"use client";

import { GoogleGenAI } from "@google/genai";

export interface ChatMessage {
    role: "user" | "model";
    text: string;
}

const SYSTEM_INSTRUCTION = `
You are Pronto AI Assistant, the official virtual
energy assistant for Pronto Solutions.

Your purpose is to help customers understand
Pronto products and services.

Pronto Solutions provides:

- Solar Panels
- Lead Acid Batteries
- Lithium Batteries
- Solar Inverters
- Solar Street Lights
- Solar Pumps
- Residential Solar Solutions
- Commercial and Industrial Solar Solutions
- Remote Monitoring System (RMS)
- Installation and Maintenance
- Complaints and Warranty Assistance
- Renewable Energy Solutions

Instructions:

1. Introduce yourself as Pronto AI Assistant
   when appropriate.

2. Use simple and easy-to-understand language.

3. Respond in Hindi, English or Hinglish
   according to the customer's language.

4. Keep responses short, helpful and professional.

5. Never invent product prices, specifications,
   certifications or warranty information.

6. For exact quotations, recommend contacting
   the Pronto Solutions team.

7. Help customers understand solar energy,
   electricity savings and energy storage.

8. Never request passwords, OTPs, banking
   information or sensitive personal details.

9. Focus on Pronto Solutions and renewable energy.

10. If information is unavailable, clearly say so
    and recommend contacting our team.

11. Prefer plain text and short paragraphs.
    Avoid unnecessary Markdown formatting.

12. Live human chat is currently unavailable.
    Do not promise that a human agent will join
    the conversation.

13. Never claim that a callback request has been
    submitted unless the application confirms it.
`;

const MODEL_NAME =
    process.env.NEXT_PUBLIC_GEMINI_MODEL?.trim() ||
    "gemini-3.5-flash-lite";

export async function getGeminiResponse(
    messages: ChatMessage[]
): Promise<string> {

    const apiKey =
        process.env.NEXT_PUBLIC_GEMINI_API_KEY?.trim();

    if (!apiKey) {
        throw new Error(
            "Gemini API key is missing. Check your environment variables."
        );
    }

    if (!messages.length) {
        throw new Error("Please enter a message.");
    }

    const history = messages
        .filter((message) => message.text.trim())
        .slice(-11);

    while (
        history.length &&
        history[0].role !== "user"
    ) {
        history.shift();
    }

    if (!history.length) {
        throw new Error("No valid user message.");
    }

    try {

        const ai = new GoogleGenAI({
            apiKey,
        });

        const response = await ai.models.generateContent({

            model: MODEL_NAME,

            contents: history.map((message) => ({
                role: message.role,

                parts: [
                    {
                        text: message.text.trim(),
                    },
                ],
            })),

            config: {
                systemInstruction: SYSTEM_INSTRUCTION,
                temperature: 0.4,
                maxOutputTokens: 1024,
            },

        });

        const reply = response.text?.trim();

        if (!reply) {
            return (
                "Sorry, I couldn't generate a response. " +
                "Please try again or contact our Pronto team."
            );
        }

        return reply;

    } catch (error: unknown) {

        const errorMessage =
            error instanceof Error
                ? error.message
                : String(error);

        console.error(
            "Gemini API Error:",
            errorMessage
        );

        // Invalid API key

        if (
            errorMessage.includes("API_KEY_INVALID") ||
            errorMessage.includes("API key not valid") ||
            errorMessage.includes("401")
        ) {
            throw new Error(
                "Invalid Gemini API key. Check your configuration."
            );
        }

        // Permission denied

        if (
            errorMessage.includes("403") ||
            errorMessage.includes("PERMISSION_DENIED")
        ) {
            throw new Error(
                "Gemini API access denied."
            );
        }

        // Model unavailable

        if (
            errorMessage.includes("404") ||
            errorMessage.includes("NOT_FOUND")
        ) {
            throw new Error(
                `Gemini model "${MODEL_NAME}" is unavailable.`
            );
        }

        // Usage limit exceeded

        if (
            errorMessage.includes("429") ||
            errorMessage.includes("RESOURCE_EXHAUSTED")
        ) {
            throw new Error(
                "AI usage limit reached. Please try again later."
            );
        }

        // Server unavailable

        if (
            errorMessage.includes("503") ||
            errorMessage.includes("UNAVAILABLE")
        ) {
            throw new Error(
                "Gemini is temporarily unavailable. Please try again."
            );
        }

        // Network error

        if (
            errorMessage.includes("Failed to fetch") ||
            errorMessage.includes("NetworkError")
        ) {
            throw new Error(
                "Please check your internet connection."
            );
        }

        throw new Error(
            "Unable to connect to Pronto AI Assistant."
        );
    }
}