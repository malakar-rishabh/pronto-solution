"use client";

import {
    signInAnonymously,
    signInWithEmailAndPassword,
    signOut,
} from "firebase/auth";

import {
    collection,
    addDoc,
    doc,
    getDoc,
    updateDoc,
    onSnapshot,
    query,
    orderBy,
    serverTimestamp,
    runTransaction,
} from "firebase/firestore";

import {
    customerAuth,
    customerDb,
    agentAuth,
    agentDb,
} from "./firebase";

export type ChatSender = "customer" | "agent";

export interface LiveMessage {
    id: string;
    sender: ChatSender;
    text: string;
}

// Authenticate website customer

export async function authenticateCustomer() {
    await customerAuth.authStateReady();

    if (customerAuth.currentUser?.isAnonymous) {
        return customerAuth.currentUser;
    }

    if (customerAuth.currentUser) {
        await signOut(customerAuth);
    }

    const result = await signInAnonymously(
        customerAuth
    );

    return result.user;
}

// Create customer support request

export async function createSupportChat() {
    const user = await authenticateCustomer();

    const chat = await addDoc(
        collection(customerDb, "chats"),
        {
            customerId: user.uid,
            status: "waiting",
            createdAt: serverTimestamp(),
        }
    );

    return chat.id;
}

// Send real-time message

export async function sendLiveMessage(
    chatId: string,
    text: string,
    sender: ChatSender
) {
    const selectedAuth =
        sender === "agent"
            ? agentAuth
            : customerAuth;

    const selectedDb =
        sender === "agent"
            ? agentDb
            : customerDb;

    await selectedAuth.authStateReady();

    const user = selectedAuth.currentUser;

    if (!user) {
        throw new Error(
            "User is not authenticated."
        );
    }

    if (
        sender === "customer" &&
        !user.isAnonymous
    ) {
        throw new Error(
            "Invalid customer session."
        );
    }

    if (
        sender === "agent" &&
        user.isAnonymous
    ) {
        throw new Error(
            "Invalid employee session."
        );
    }

    const message = text.trim();

    if (!message || message.length > 4000) {
        throw new Error("Invalid message.");
    }

    await addDoc(
        collection(
            selectedDb,
            "chats",
            chatId,
            "messages"
        ),
        {
            senderId: user.uid,
            sender,
            text: message,
            createdAt: serverTimestamp(),
        }
    );
}

// Listen to real-time messages

export function listenToMessages(
    chatId: string,
    callback: (messages: LiveMessage[]) => void,
    onError: (error: Error) => void = console.error,
    role: ChatSender = "customer"
) {
    const selectedDb =
        role === "agent"
            ? agentDb
            : customerDb;

    const messagesQuery = query(
        collection(
            selectedDb,
            "chats",
            chatId,
            "messages"
        ),
        orderBy("createdAt", "asc")
    );

    return onSnapshot(
        messagesQuery,
        (snapshot) => {
            const messages: LiveMessage[] =
                snapshot.docs.map((item) => ({
                    id: item.id,
                    sender: item.data().sender,
                    text: item.data().text,
                }));

            callback(messages);
        },
        onError
    );
}

// Listen to customer chat status

export function listenToChatStatus(
    chatId: string,
    callback: (status: string) => void,
    onError: (error: Error) => void = console.error,
    role: ChatSender = "customer"
) {
    const selectedDb =
        role === "agent"
            ? agentDb
            : customerDb;

    return onSnapshot(
        doc(selectedDb, "chats", chatId),
        (snapshot) => {
            if (snapshot.exists()) {
                callback(snapshot.data().status);
            }
        },
        onError
    );
}

// Customer care employee login

export async function loginAgent(
    email: string,
    password: string
) {
    const result =
        await signInWithEmailAndPassword(
            agentAuth,
            email,
            password
        );

    try {
        const agent = await getDoc(
            doc(
                agentDb,
                "agents",
                result.user.uid
            )
        );

        if (!agent.exists()) {
            throw new Error(
                "Unauthorized support account."
            );
        }

        return result.user;
    } catch (error) {
        await signOut(agentAuth);
        throw error;
    }
}

// Verify employee account

async function authenticateAgent() {
    await agentAuth.authStateReady();

    const user = agentAuth.currentUser;

    if (!user || user.isAnonymous) {
        throw new Error(
            "Agent is not authenticated."
        );
    }

    const agent = await getDoc(
        doc(agentDb, "agents", user.uid)
    );

    if (!agent.exists()) {
        throw new Error(
            "Unauthorized support account."
        );
    }

    return user;
}

// Agent accepts customer conversation

export async function acceptChat(
    chatId: string
) {
    const user = await authenticateAgent();

    const chatRef = doc(
        agentDb,
        "chats",
        chatId
    );

    await runTransaction(
        agentDb,
        async (transaction) => {
            const snapshot =
                await transaction.get(chatRef);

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
                agentId: user.uid,
                updatedAt: serverTimestamp(),
            });
        }
    );
}

// Close customer conversation

export async function closeChat(
    chatId: string
) {
    const user = await authenticateAgent();

    const chatRef = doc(
        agentDb,
        "chats",
        chatId
    );

    await runTransaction(
        agentDb,
        async (transaction) => {
            const snapshot =
                await transaction.get(chatRef);

            if (
                !snapshot.exists() ||
                snapshot.data().agentId !== user.uid ||
                snapshot.data().status !== "active"
            ) {
                throw new Error(
                    "You cannot close this conversation."
                );
            }

            transaction.update(chatRef, {
                status: "closed",
                updatedAt: serverTimestamp(),
            });
        }
    );
}

// Agent logout

export async function logoutAgent() {
    await signOut(agentAuth);
}

// Update typing activity

export async function setTypingStatus(
    chatId: string,
    sender: ChatSender,
    isTyping: boolean
) {
    const selectedDb =
        sender === "agent" ? agentDb : customerDb;

    const selectedAuth =
        sender === "agent" ? agentAuth : customerAuth;

    await selectedAuth.authStateReady();

    if (!selectedAuth.currentUser) return;

    const field =
        sender === "agent"
            ? "agentTypingAt"
            : "customerTypingAt";

    await updateDoc(
        doc(selectedDb, "chats", chatId),
        {
            [field]: isTyping
                ? serverTimestamp()
                : null,
        }
    );
}

// Listen to the other person's typing activity

export function listenToTypingStatus(
    chatId: string,
    role: ChatSender,
    callback: (isTyping: boolean) => void
) {
    const selectedDb =
        role === "agent" ? agentDb : customerDb;

    let timer: ReturnType<typeof setTimeout>;

    const unsubscribe = onSnapshot(
        doc(selectedDb, "chats", chatId),
        (snapshot) => {
            clearTimeout(timer);

            const data = snapshot.data();

            const timestamp =
                role === "agent"
                    ? data?.customerTypingAt
                    : data?.agentTypingAt;

            const remaining = timestamp
                ? 5000 - (Date.now() - timestamp.toMillis())
                : 0;

            const isTyping =
                data?.status === "active" &&
                remaining > 0;

            callback(isTyping);

            if (isTyping) {
                timer = setTimeout(
                    () => callback(false),
                    remaining
                );
            }
        },
        (error) => {
            console.error("Typing listener:", error);
            callback(false);
        }
    );

    return () => {
        clearTimeout(timer);
        unsubscribe();
    };
}