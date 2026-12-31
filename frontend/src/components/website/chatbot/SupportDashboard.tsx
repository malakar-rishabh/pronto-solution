"use client";

import { useEffect, useState, useRef } from "react";

import {
    collection,
    onSnapshot,
    query,
    where,
    doc,
    getDoc,
    runTransaction,
    serverTimestamp,
} from "firebase/firestore";

import { onAuthStateChanged } from "firebase/auth";

import {
    Headset,
    LogOut,
    UserRound,
    Send,
    Clock,
    MessageSquare,
    CheckCircle,
    Mail,
    LockKeyhole,
    Eye,
    EyeOff,
} from "lucide-react";

import {
    agentAuth as auth,
    agentDb as db,
} from "@/lib/firebase";

import {
    loginAgent,
    logoutAgent,
    sendLiveMessage,
    listenToMessages,
    closeChat,
} from "@/lib/live-chat";

import styles from "./SupportDashboard.module.css";
import TypingIndicator from "./TypingIndicator";
import { useLiveTyping } from "@/hooks/useLiveTyping";

interface SupportChat {
    id: string;
    customerId: string;
    status: "waiting" | "active" | "closed";
    agentId?: string;
}

interface LiveMessage {
    id: string;
    sender: "customer" | "agent";
    text: string;
}

export default function SupportDashboard() {
    const [agentId, setAgentId] = useState("");
    const [checkingAuth, setCheckingAuth] = useState(true);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [waitingChats, setWaitingChats] =
        useState<SupportChat[]>([]);

    const [assignedChats, setAssignedChats] =
        useState<SupportChat[]>([]);

    const [selectedChatId, setSelectedChatId] =
        useState<string | null>(null);

    const [messages, setMessages] =
        useState<LiveMessage[]>([]);

    const [reply, setReply] = useState("");
    const [sending, setSending] = useState(false);

    const messagesEndRef = useRef<HTMLDivElement>(null);

    const chats = [...waitingChats, ...assignedChats];

    const selectedChat = chats.find(
        (chat) => chat.id === selectedChatId
    );

    const isCustomerTyping = useLiveTyping(
        selectedChatId,
        "agent",
        !!agentId && selectedChat?.status === "active" && selectedChat?.agentId === agentId,
        reply
    );

    const activeChats = assignedChats.filter(
        (chat) => chat.status === "active"
    );

    const closedChats = assignedChats.filter(
        (chat) => chat.status === "closed"
    );

    // Check employee authentication

    useEffect(() => {
        let mounted = true;
        let revision = 0;

        const unsubscribe = onAuthStateChanged(
            auth,
            async (user) => {
                const currentRevision = ++revision;

                setCheckingAuth(true);
                setAgentId("");

                try {
                    if (user && !user.isAnonymous) {
                        const agent = await getDoc(
                            doc(db, "agents", user.uid)
                        );

                        if (
                            mounted &&
                            currentRevision === revision &&
                            agent.exists()
                        ) {
                            setAgentId(user.uid);
                        }
                    }
                } catch {
                    if (mounted && currentRevision === revision) {
                        setError("Unable to verify employee account.");
                    }
                } finally {
                    if (mounted && currentRevision === revision) {
                        setCheckingAuth(false);
                    }
                }
            }
        );

        return () => {
            mounted = false;
            unsubscribe();
        };
    }, []);

    // Listen for incoming customer requests

    useEffect(() => {
        if (!agentId) return;

        const waitingQuery = query(
            collection(db, "chats"),
            where("status", "==", "waiting")
        );

        const assignedQuery = query(
            collection(db, "chats"),
            where("agentId", "==", agentId)
        );

        const unsubscribeWaiting = onSnapshot(
            waitingQuery,
            (snapshot) => {
                setWaitingChats(
                    snapshot.docs.map((item) => ({
                        ...item.data(),
                        id: item.id,
                    } as SupportChat))
                );
            },
            (error) => setError(error.message)
        );

        const unsubscribeAssigned = onSnapshot(
            assignedQuery,
            (snapshot) => {
                setAssignedChats(
                    snapshot.docs.map((item) => ({
                        ...item.data(),
                        id: item.id,
                    } as SupportChat))
                );
            },
            (error) => setError(error.message)
        );

        return () => {
            unsubscribeWaiting();
            unsubscribeAssigned();
        };
    }, [agentId]);

    // Listen for messages in the selected conversation

    const canReadMessages =
        !!agentId &&
        selectedChat?.agentId === agentId;

    useEffect(() => {
        setMessages([]);

        if (!selectedChatId || !canReadMessages) return;

        return listenToMessages(
            selectedChatId,
            setMessages,
            (error) => setError(error.message),
            "agent"
        );
    }, [selectedChatId, canReadMessages]);

    // Automatically scroll to latest message

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
        });
    }, [messages, isCustomerTyping]);

    // Employee login

    async function handleLogin(
        event: React.FormEvent<HTMLFormElement>
    ) {
        event.preventDefault();

        setLoading(true);
        setError("");

        try {
            await loginAgent(email.trim(), password);
            setPassword("");
        } catch {
            setError(
                "Invalid login details or unauthorized employee account."
            );
        } finally {
            setLoading(false);
        }
    }

    // Accept customer request safely

    async function handleAcceptChat(chatId: string) {
        if (!agentId) return;

        setLoading(true);
        setError("");

        try {
            const chatRef = doc(db, "chats", chatId);

            await runTransaction(db, async (transaction) => {
                const snapshot = await transaction.get(chatRef);

                if (
                    !snapshot.exists() ||
                    snapshot.data().status !== "waiting"
                ) {
                    throw new Error(
                        "This request is no longer available."
                    );
                }

                transaction.update(chatRef, {
                    status: "active",
                    agentId,
                    updatedAt: serverTimestamp(),
                });
            });

            setSelectedChatId(chatId);

        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "Unable to accept this conversation."
            );
        } finally {
            setLoading(false);
        }
    }

    // Send employee reply

    async function handleSendReply(
        event: React.FormEvent<HTMLFormElement>
    ) {
        event.preventDefault();

        if (
            !selectedChat ||
            selectedChat.status !== "active" ||
            selectedChat.agentId !== agentId ||
            !reply.trim() ||
            sending
        ) {
            return;
        }

        setSending(true);
        setError("");

        try {
            await sendLiveMessage(
                selectedChat.id,
                reply.trim(),
                "agent"
            );

            setReply("");
        } catch {
            setError("Unable to send message. Please try again.");
        } finally {
            setSending(false);
        }
    }

    // Close conversation

    async function handleCloseChat() {
        if (
            !selectedChat ||
            selectedChat.agentId !== agentId ||
            selectedChat.status !== "active"
        ) return;

        if (!window.confirm("End this customer conversation?")) {
            return;
        }

        try {
            await closeChat(selectedChat.id);
        } catch {
            setError("Unable to close conversation.");
        }
    }

    // Employee logout

    async function handleLogout() {
        try {
            await logoutAgent();

            setAgentId("");
            setSelectedChatId(null);
            setWaitingChats([]);
            setAssignedChats([]);
            setMessages([]);
            setReply("");
            setError("");
        } catch {
            setError("Unable to logout. Please try again.");
        }
    }

    // Loading screen

    if (checkingAuth) {
        return (
            <main className={styles.loginPage}>
                <p>Loading Pronto Customer Care...</p>
            </main>
        );
    }

    // Employee login screen

    if (!agentId) {
        return (
            <main className={styles.loginPage}>

                <div className={styles.loginCard}>

                    <div className={styles.loginIcon}>
                        <Headset size={36} />
                    </div>

                    <h1>PRONTO Solutions</h1>

                    <h2>Customer Care Login</h2>

                    <p>
                        Sign in to manage customer conversations.
                    </p>

                    <form onSubmit={handleLogin}>

                        <div className={styles.inputGroup}>
                            <Mail size={20} />

                            <input
                                type="email"
                                placeholder="Employee email"
                                aria-label="Employee email"
                                autoComplete="username"
                                value={email}
                                onChange={(event) =>
                                    setEmail(event.target.value)
                                }
                                required
                            />
                        </div>

                        <div className={styles.inputGroup}>
                            <LockKeyhole size={20} />

                            <input
                                type={
                                    showPassword
                                        ? "text"
                                        : "password"
                                }
                                placeholder="Password"
                                aria-label="Password"
                                autoComplete="current-password"
                                value={password}
                                onChange={(event) =>
                                    setPassword(event.target.value)
                                }
                                required
                            />

                            <button
                                type="button"
                                className={styles.passwordButton}
                                aria-label={
                                    showPassword
                                        ? "Hide password"
                                        : "Show password"
                                }
                                onClick={() =>
                                    setShowPassword(!showPassword)
                                }
                            >
                                {showPassword ? (
                                    <EyeOff size={20} />
                                ) : (
                                    <Eye size={20} />
                                )}
                            </button>
                        </div>

                        {error && (
                            <p className={styles.error}>
                                {error}
                            </p>
                        )}

                        <button
                            type="submit"
                            className={styles.loginButton}
                            disabled={loading}
                        >
                            {loading
                                ? "Signing in..."
                                : "Login to Dashboard"}
                        </button>

                    </form>

                    <span className={styles.loginFooter}>
                        Authorized Pronto employees only
                    </span>

                </div>

            </main>
        );
    }

    // Customer care dashboard

    return (
        <main className={styles.dashboard}>

            <header className={styles.header}>

                <div className={styles.brand}>
                    <Headset size={32} />

                    <div>
                        <h1>PRONTO Solutions</h1>
                        <p>Customer Care Dashboard</p>
                    </div>
                </div>

                <button
                    className={styles.logoutButton}
                    onClick={handleLogout}
                >
                    <LogOut size={18} />
                    Logout
                </button>

            </header>

            <div className={styles.container}>

                <div className={styles.stats}>

                    <div className={styles.statCard}>
                        <Clock size={28} />

                        <div>
                            <span>Waiting Requests</span>
                            <h2>{waitingChats.length}</h2>
                        </div>
                    </div>

                    <div className={styles.statCard}>
                        <MessageSquare size={28} />

                        <div>
                            <span>My Active Chats</span>
                            <h2>{activeChats.length}</h2>
                        </div>
                    </div>

                    <div className={styles.statCard}>
                        <CheckCircle size={28} />

                        <div>
                            <span>My Closed Chats</span>
                            <h2>{closedChats.length}</h2>
                        </div>
                    </div>

                </div>

                {error && (
                    <p className={styles.error}>
                        {error}
                    </p>
                )}

                <div className={styles.chatLayout}>

                    {/* Customer conversation list */}

                    <aside className={styles.sidebar}>

                        <div className={styles.sidebarHeader}>
                            <h2>Conversations</h2>
                            <span>{chats.length} requests</span>
                        </div>

                        <div className={styles.chatList}>

                            {chats.length === 0 && (
                                <div className={styles.noRequests}>
                                    <MessageSquare size={32} />
                                    <p>No customer requests yet.</p>
                                </div>
                            )}

                            {chats.map((chat) => (

                                <div
                                    key={chat.id}
                                    className={`${styles.chatItem} ${selectedChatId === chat.id
                                            ? styles.selected
                                            : ""
                                        }`}
                                >

                                    <button
                                        type="button"
                                        className={styles.customerInfo}
                                        onClick={() => {
                                            setSelectedChatId(chat.id);
                                            setReply("");
                                        }}
                                    >

                                        <div className={styles.avatar}>
                                            <UserRound size={22} />
                                        </div>

                                        <div>
                                            <h3>
                                                Customer #
                                                {chat.id.slice(-6)}
                                            </h3>

                                            <span
                                                className={
                                                    styles[chat.status]
                                                }
                                            >
                                                {chat.status}
                                            </span>
                                        </div>

                                    </button>

                                    {chat.status === "waiting" && (
                                        <button
                                            className={styles.acceptButton}
                                            disabled={loading}
                                            onClick={() =>
                                                handleAcceptChat(chat.id)
                                            }
                                        >
                                            Accept Chat
                                        </button>
                                    )}

                                </div>

                            ))}

                        </div>

                    </aside>

                    {/* Conversation panel */}

                    <section className={styles.conversation}>

                        {selectedChat ? (

                            <>

                                <div className={styles.chatHeader}>

                                    <div className={styles.customerInfo}>

                                        <div className={styles.avatar}>
                                            <UserRound size={24} />
                                        </div>

                                        <div>
                                            <h3>
                                                Customer #
                                                {selectedChat.id.slice(-6)}
                                            </h3>

                                            <span
                                                className={
                                                    styles[selectedChat.status]
                                                }
                                            >
                                                {selectedChat.status}
                                            </span>
                                        </div>

                                    </div>

                                    {selectedChat.status === "active" &&
                                        selectedChat.agentId === agentId && (
                                            <button
                                                className={styles.endButton}
                                                onClick={handleCloseChat}
                                            >
                                                End Chat
                                            </button>
                                        )}

                                </div>

                                <div className={styles.messages}>

                                    {selectedChat.status === "waiting" ? (
                                        <div className={styles.emptyState}>
                                            <Headset size={42} />
                                            <p>
                                                Accept this request to
                                                start the conversation.
                                            </p>
                                        </div>
                                    ) : (
                                        messages.map((message) => (

                                            <div
                                                key={message.id}
                                                className={`${styles.message} ${message.sender === "agent"
                                                        ? styles.agentMessage
                                                        : styles.customerMessage
                                                    }`}
                                            >
                                                <span>
                                                    {message.sender === "agent"
                                                        ? "Pronto Customer Care"
                                                        : "Customer"}
                                                </span>

                                                <p>{message.text}</p>

                                            </div>

                                        ))
                                    )}

                                    {isCustomerTyping && <TypingIndicator label="Customer" />}
                                    <div ref={messagesEndRef} />

                                </div>

                                {selectedChat.status === "active" &&
                                    selectedChat.agentId === agentId && (

                                        <form
                                            className={styles.replyForm}
                                            onSubmit={handleSendReply}
                                        >

                                            <input
                                                type="text"
                                                placeholder="Type your reply..."
                                                aria-label="Your reply"
                                                maxLength={4000}
                                                value={reply}
                                                onChange={(event) =>
                                                    setReply(event.target.value)
                                                }
                                            />

                                            <button
                                                type="submit"
                                                disabled={
                                                    sending || !reply.trim()
                                                }
                                            >
                                                <Send size={20} />
                                                Send
                                            </button>

                                        </form>

                                    )}

                                {selectedChat.status === "closed" && (
                                    <div className={styles.closedNotice}>
                                        This conversation has been closed.
                                    </div>
                                )}

                            </>

                        ) : (

                            <div className={styles.emptyState}>
                                <Headset size={64} />

                                <h2>Welcome to Pronto Customer Care</h2>

                                <p>
                                    Select or accept a customer request
                                    to start a conversation.
                                </p>
                            </div>

                        )}

                    </section>

                </div>

            </div>

        </main>
    );
}