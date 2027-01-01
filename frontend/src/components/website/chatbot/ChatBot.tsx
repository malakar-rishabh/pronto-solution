"use client";

import {
    useState,
    useEffect,
    useRef,
    type FormEvent,
} from "react";

import Image from "next/image";
import Link from "next/link";
import TypingIndicator from "./TypingIndicator";

import { useLiveTyping } from "@/hooks/useLiveTyping";

import {
    MessageCircle,
    X,
    Minus,
    Send,
    Package,
    FileText,
    ShieldCheck,
    Headset,
    ArrowRight,
    Smile,
    Zap,
    UserRound,
    RotateCcw,
} from "lucide-react";

import {
    getGeminiResponse,
    type ChatMessage,
} from "@/utils/gemini";

import { getImagePath } from "@/utils/getImagePath";

import {
    createSupportChat,
    sendLiveMessage,
    listenToMessages,
    listenToChatStatus,
} from "@/lib/live-chat";

import styles from "./ChatBot.module.css";
const ENABLE_LIVE_CHAT = process.env.NEXT_PUBLIC_ENABLE_LIVE_CHAT === "true";
const welcomeMessage: ChatMessage = {
    role: "model",
    text: "👋 Hi! Welcome to Pronto Solutions.\nHow can we help you today?",
};

const quickActions = [
    {
        title: "Product Information",
        icon: Package,
        message:
            "Tell me about Pronto products and services.",
    },
    {
        title: "Get a Quote",
        icon: FileText,
        message:
            "How can I get a quotation for my energy requirements?",
    },
    {
        title: "Service & Warranty",
        icon: ShieldCheck,
        message:
            "Tell me about service and warranty support.",
    },
    {
        title: "Talk to an Expert",
        icon: Headset,
        message: "I want to talk to a human support agent.",
    },
];

const emojis = ["😊", "👋", "👍", "🙏", "⚡", "☀️"];

function wantsHuman(text: string) {
    return /\b(human|real person|real agent|customer\s*(care|support)|support agent|executive|talk to an expert|talk to someone)\b|कस्टमर केयर|इंसान से बात|मानव सहायता/i.test(text);
}

function ProntoAvatar() {
    return (
        <div className={styles.avatar}>
            <Image
                src={getImagePath("/logos/pronto-icon.svg")}
                alt="Pronto Solutions"
                width={42}
                height={42}
                unoptimized
            />
        </div>
    );
}

export default function ChatBot() {
    const [isOpen, setIsOpen] = useState(false);

    const [messages, setMessages] =
        useState<ChatMessage[]>([welcomeMessage]);

    const [chatId, setChatId] = useState<string | null>(null);
    const [status, setStatus] = useState("waiting");
    const [liveMessages, setLiveMessages] = useState<{
        id: string; sender: "customer" | "agent"; text: string;
    }[]>([]);
    const [liveReady, setLiveReady] = useState(false);
    const [displayHistory, setDisplayHistory] = useState<ChatMessage[]>([]);
    const archivedChat = useRef<string | null>(null);

    useEffect(() => {
        if (!ENABLE_LIVE_CHAT || !chatId) return;
        const fail = (error: Error) => {
            console.error("Live chat listener:", error);
            setError("Live support connection interrupted. Please contact our team.");
            setLiveReady(false);
        };
        const stopMessages = listenToMessages(chatId, setLiveMessages, fail);
        const stopStatus = listenToChatStatus(chatId, (value) => {
            setStatus(value);
            setLiveReady(true);
        }, fail);
        return () => { stopMessages(); stopStatus(); };
    }, [chatId]);

    const [input, setInput] = useState("");

    const isAgentTyping = useLiveTyping(
        chatId,
        "customer",
        ENABLE_LIVE_CHAT && !!chatId && status === "active" && isOpen,
        input
    );
    const [isLoading, setIsLoading] = useState(false);

    const [error, setError] = useState("");

    const [showEmojis, setShowEmojis] = useState(false);

    const [hasOpened, setHasOpened] = useState(false);

    const messagesRef = useRef<HTMLDivElement>(null);

    const inputRef = useRef<HTMLInputElement>(null);

    const pendingRef = useRef(false);

    useEffect(() => {
        if (isOpen && messagesRef.current) {
            messagesRef.current.scrollTo({
                top: messagesRef.current.scrollHeight,
                behavior: "smooth",
            });
        }
    }, [messages, liveMessages, status, isLoading, error, isOpen, isAgentTyping, displayHistory]);

    useEffect(() => {
        if (!ENABLE_LIVE_CHAT || !chatId || status !== "closed" || !liveReady || isLoading || archivedChat.current === chatId) return;
        archivedChat.current = chatId;
        setDisplayHistory(previous => [
            ...previous,
            ...(previous.length ? messages.slice(1) : messages),
            ...liveMessages.map((message): ChatMessage => ({
                role: message.sender === "customer" ? "user" : "model",
                text: message.sender === "agent" ? `Pronto Customer Care: ${message.text}` : message.text,
            })),
            { role: "model", text: "✓ Live support chat has ended.\n\nYour conversation with Pronto Customer Care has been closed.\n\nPronto AI Assistant is back. How else can I help you?" },
        ]);
        setMessages([welcomeMessage]);
        setChatId(null);
        setLiveMessages([]);
        setLiveReady(false);
        setStatus("waiting");
        setError("");
    }, [chatId, status, liveReady, isLoading, messages, liveMessages]);

    const toggleChat = () => {
        setIsOpen((previous) => !previous);
        setHasOpened(true);
        setShowEmojis(false);
    };

    const closeChat = () => {
        setIsOpen(false);
        setShowEmojis(false);
    };

    const clearChat = () => {
        if (pendingRef.current || (chatId && status !== "closed")) return;
        setChatId(null);
        setLiveMessages([]);
        setLiveReady(false);
        setStatus("waiting");

        setMessages([welcomeMessage]);
        setDisplayHistory([]);
        setInput("");
        setError("");
        setShowEmojis(false);
    };

    const sendMessage = async (value: string) => {
        const text = value.trim();

        if (!text || pendingRef.current) return;

        pendingRef.current = true;

        if (ENABLE_LIVE_CHAT && (chatId || wantsHuman(text))) {
            setIsLoading(true);
            setError("");
            setShowEmojis(false);
            try {
                if (chatId && (!liveReady || status === "closed")) {
                    throw new Error("Support chat is not available for sending.");
                }
                let id = chatId;
                if (!id) {
                    id = await createSupportChat();
                    setStatus("waiting");
                    setLiveReady(false);
                    setChatId(id);
                }
                await sendLiveMessage(id, text, "customer");
                setInput("");
            } catch (error) {
                console.error("Live support error:", error);
                setInput(text);
                setError("Unable to send your support message. Please try again or contact our team.");
            } finally {
                setIsLoading(false);
                pendingRef.current = false;
            }
            return;
        }

        const userMessage: ChatMessage = {
            role: "user",
            text,
        };

        const updatedMessages = [
            ...messages,
            userMessage,
        ];

        setMessages(updatedMessages);
        setInput("");
        setError("");
        setShowEmojis(false);
        setIsLoading(true);

        try {
            if (!ENABLE_LIVE_CHAT && wantsHuman(text)) {
                setMessages((previous) => [
                    ...previous,
                    {
                        role: "model",
                        text: "Live human chat is currently unavailable. Please contact our Pronto team through the Contact Us page. I can still help you with product and service questions.",
                    },
                ]);
                return;
            }

            const conversation =
                updatedMessages.slice(1);

            const reply =
                await getGeminiResponse(conversation);

            setMessages((previous) => [
                ...previous,
                {
                    role: "model",
                    text: reply,
                },
            ]);
        } catch (error) {
            console.error("Gemini API Error:", error);

            setMessages(messages);
            setInput(text);

            setError(
                "Unable to connect right now. Please try again or contact our team."
            );
        } finally {
            setIsLoading(false);
            pendingRef.current = false;
        }
    };

    const handleSubmit = (
        event: FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();
        void sendMessage(input);
    };

    return (
        <div className={styles.chatbot}>
            {isOpen && (
                <section
                    id="pronto-chat-window"
                    className={styles.chatWindow}
                    aria-label="Pronto AI Assistant"
                >
                    {/* Header */}

                    <header className={styles.header}>
                        <ProntoAvatar />

                        <div className={styles.headerContent}>
                            <h3>PRONTO Solutions</h3>
                            <p>Ask us anything!</p>
                        </div>

                        <div className={styles.headerActions}>
                            {(displayHistory.length > 0 || messages.length > 1 || status === "closed") && (
                                <button
                                    type="button"
                                    onClick={clearChat}
                                    disabled={isLoading || (!!chatId && status !== "closed")}
                                    title="Clear conversation"
                                    aria-label="Clear conversation"
                                >
                                    <RotateCcw size={17} />
                                </button>
                            )}

                            <button
                                type="button"
                                onClick={closeChat}
                                aria-label="Minimize chat"
                            >
                                <Minus size={22} />
                            </button>

                            <button
                                type="button"
                                onClick={closeChat}
                                aria-label="Close chat"
                            >
                                <X size={23} />
                            </button>
                        </div>
                    </header>

                    {/* Status Bar */}

                    <div className={styles.statusBar}>
                        <span className={styles.onlineDot} />

                        <strong>{!chatId ? "AI Assistant" : status === "active" ? "Customer Care" : status === "closed" ? "Chat ended" : "Waiting for agent"}</strong>

                        <span className={styles.statusDivider} />

                        <span>{!chatId ? "Usually replies instantly" : status === "active" ? "Human support" : status === "closed" ? "Support ended" : "Request submitted"}</span>
                    </div>

                    {/* Messages */}

                    <div
                        ref={messagesRef}
                        className={styles.messages}
                        role="log"
                        aria-live="polite"
                    >
                        {[...displayHistory, ...(displayHistory.length ? messages.slice(1) : messages)].map((message, index) => (
                            <div
                                key={index}
                                className={`${styles.messageRow} ${message.role === "user"
                                        ? styles.userRow
                                        : styles.botRow
                                    }`}
                            >
                                {message.role === "model" ? (
                                    <ProntoAvatar />
                                ) : (
                                    <div className={styles.userAvatar}>
                                        <UserRound size={17} />
                                    </div>
                                )}

                                <div className={styles.messageContent}>
                                    <div
                                        className={`${styles.messageBubble} ${message.role === "user"
                                                ? styles.userBubble
                                                : styles.botBubble
                                            }`}
                                    >
                                        {message.text}
                                    </div>

                                    {index === 0 && (
                                        <span className={styles.messageTime}>
                                            Just now
                                        </span>
                                    )}
                                </div>
                            </div>
                        ))}

                        {/* Quick Action Buttons */}

                        {messages.length === 1 && !displayHistory.length && !chatId && (
                            <div className={styles.quickActions}>
                                {quickActions.filter((action) => ENABLE_LIVE_CHAT || action.title !== "Talk to an Expert").map((action) => {
                                    const Icon = action.icon;

                                    const content = (
                                        <>
                                            <Icon
                                                size={23}
                                                className={styles.actionIcon}
                                            />

                                            <span>{action.title}</span>

                                            <ArrowRight
                                                size={19}
                                                className={styles.actionArrow}
                                            />
                                        </>
                                    );

                                    return (
                                        <button
                                            key={action.title}
                                            type="button"
                                            disabled={isLoading}
                                            className={styles.actionButton}
                                            onClick={() =>
                                                void sendMessage(
                                                    action.message || ""
                                                )
                                            }
                                        >
                                            {content}
                                        </button>
                                    );
                                })}
                            </div>
                        )}

                        {ENABLE_LIVE_CHAT && chatId && (
                            <>
                                <div className={styles.messageBubble} role="status">
                                    {status === "active" ? "A Pronto support agent has joined the chat." : status === "closed" ? "Your support conversation has ended." : "Your support request has been created. Please wait for an available Pronto team member."}
                                </div>
                                {liveMessages.map((message) => (
                                    <div key={message.id} className={`${styles.messageRow} ${message.sender === "customer" ? styles.userRow : styles.botRow}`}>
                                        {message.sender === "agent" ? <ProntoAvatar /> : <div className={styles.userAvatar}><UserRound size={17} /></div>}
                                        <div className={styles.messageContent}>
                                            {message.sender === "agent" && <span className={styles.messageTime}>Pronto Customer Care</span>}
                                            <div className={`${styles.messageBubble} ${message.sender === "customer" ? styles.userBubble : styles.botBubble}`}>{message.text}</div>
                                        </div>
                                    </div>
                                ))}
                                {isAgentTyping && <TypingIndicator label="Pronto Customer Care" />}
                            </>
                        )}
                        {ENABLE_LIVE_CHAT && !chatId && (messages.length > 1 || displayHistory.length > 0) && (
                            <button type="button" className={styles.actionButton} disabled={isLoading} onClick={() => void sendMessage("I want to talk to a human support agent.")}><Headset size={19} /> Talk to an Expert</button>
                        )}

                        {!ENABLE_LIVE_CHAT && messages.length > 1 && (
                            <Link href="/contact" className={styles.actionButton} onClick={closeChat}>
                                <Headset size={19} /> Contact our team
                            </Link>
                        )}

                        {/* Typing Indicator */}

                        {isLoading && !chatId && (
                            <div className={styles.messageRow}>
                                <ProntoAvatar />

                                <div
                                    className={styles.typingIndicator}
                                    aria-label="Assistant is responding"
                                >
                                    <span />
                                    <span />
                                    <span />
                                </div>
                            </div>
                        )}

                        {/* Error Message */}

                        {error && (
                            <div
                                className={styles.errorMessage}
                                role="alert"
                            >
                                {error}

                                <Link
                                    href="/contact"
                                    onClick={closeChat}
                                >
                                    Contact our team
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Footer */}

                    <div className={styles.footer}>
                        {showEmojis && (
                            <div className={styles.emojiPicker}>
                                {emojis.map((emoji) => (
                                    <button
                                        key={emoji}
                                        type="button"
                                        onClick={() => {
                                            setInput(
                                                (previous) =>
                                                    (previous + emoji)
                                                        .slice(0, 1000)
                                            );

                                            setShowEmojis(false);
                                            inputRef.current?.focus();
                                        }}
                                    >
                                        {emoji}
                                    </button>
                                ))}
                            </div>
                        )}

                        <form
                            className={styles.inputForm}
                            onSubmit={handleSubmit}
                        >
                            <input
                                ref={inputRef}
                                type="text"
                                placeholder="Type your message..."
                                aria-label="Your message"
                                value={input}
                                maxLength={1000}
                                autoComplete="off"
                                onChange={(event) =>
                                    setInput(event.target.value)
                                }
                            />

                            <button
                                type="button"
                                className={styles.emojiButton}
                                onClick={() =>
                                    setShowEmojis(!showEmojis)
                                }
                                aria-label="Choose emoji"
                                aria-expanded={showEmojis}
                            >
                                <Smile size={23} />
                            </button>

                            <button
                                type="submit"
                                className={styles.sendButton}
                                disabled={
                                    !input.trim() || isLoading || (!!chatId && (!liveReady || status === "closed"))
                                }
                                aria-label="Send message"
                            >
                                <Send size={21} />
                            </button>
                        </form>

                        <div className={styles.poweredBy}>
                            <Zap size={14} />
                            Powered by Pronto Solutions
                        </div>

                        <p className={styles.privacyNote}>
                            AI can make mistakes. AI messages are processed by Google.
                            {ENABLE_LIVE_CHAT && " Live support messages are stored in Firebase and visible to authorized support staff."} Do not share sensitive information.
                        </p>
                    </div>
                </section>
            )}

            {/* Floating Chat Button */}

            <div className={styles.launcher}>
                {!isOpen && (
                    <button
                        type="button"
                        className={styles.chatLabel}
                        onClick={toggleChat}
                    >
                        👋 Chat with us
                    </button>
                )}

                <button
                    type="button"
                    className={styles.floatingButton}
                    onClick={toggleChat}
                    aria-label={
                        isOpen
                            ? "Close chatbot"
                            : "Open chatbot"
                    }
                    aria-expanded={isOpen}
                    aria-controls={
                        isOpen
                            ? "pronto-chat-window"
                            : undefined
                    }
                >
                    {isOpen ? (
                        <X size={29} />
                    ) : (
                        <MessageCircle
                            size={31}
                            fill="white"
                            strokeWidth={1.5}
                            className={styles.chatIcon}
                        />
                    )}

                    {!isOpen && !hasOpened && (
                        <span className={styles.notificationDot} />
                    )}
                </button>
            </div>
        </div>
    );
}