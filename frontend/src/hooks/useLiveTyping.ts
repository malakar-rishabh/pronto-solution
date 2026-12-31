"use client";

import {
    useEffect,
    useRef,
    useState,
} from "react";

import {
    setTypingStatus,
    listenToTypingStatus,
    type ChatSender,
} from "@/lib/live-chat";

export function useLiveTyping(
    chatId: string | null,
    role: ChatSender,
    enabled: boolean,
    input: string
) {
    const [isOtherTyping, setIsOtherTyping] =
        useState(false);

    const lastWrite = useRef(0);
    const typing = useRef(false);

    useEffect(() => {
        setIsOtherTyping(false);
        lastWrite.current = 0;
        typing.current = false;

        if (!chatId || !enabled) return;

        return listenToTypingStatus(
            chatId,
            role,
            setIsOtherTyping
        );
    }, [chatId, role, enabled]);

    useEffect(() => {
        if (!chatId || !enabled) return;

        const update = (value: boolean) => {
            void setTypingStatus(
                chatId,
                role,
                value
            ).catch(console.error);
        };

        if (!input.trim()) {
            if (typing.current) {
                typing.current = false;
                update(false);
            }

            return;
        }

        const now = Date.now();

        if (
            !typing.current ||
            now - lastWrite.current >= 2000
        ) {
            typing.current = true;
            lastWrite.current = now;
            update(true);
        }

        const timer = setTimeout(() => {
            typing.current = false;
            update(false);
        }, 2500);

        return () => clearTimeout(timer);

    }, [input, chatId, role, enabled]);

    return enabled && isOtherTyping;
}