import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
const model = process.env.NEXT_PUBLIC_GEMINI_MODEL;

const systemInstruction = `
You are Pronto AI Assistant, the official energy
assistant for Pronto Solutions.

Help customers understand:

- Lithium Batteries
- Lead Acid Batteries
- Solar Inverters
- Residential Solar Solutions
- Commercial and Industrial Solar
- Solar Street Lights
- Solar Pumps
- Remote Monitoring System (RMS)
- Customer Support
- Renewable Energy Solutions

Rules:

1. Respond in simple and understandable language.
2. Respond in Hindi, English or Hinglish,
   depending on the customer's language.
3. Be professional, friendly and helpful.
4. Do not invent product prices or specifications.
5. Recommend contacting the Pronto team when
   information is unavailable.
6. Keep responses concise and relevant.
`;

export async function getGeminiResponse(
    message: string
): Promise<string> {
    if (!apiKey) {
        throw new Error("Gemini API key is missing.");
    }

    if (!model) {
        throw new Error("Gemini model is missing.");
    }

    const ai = new GoogleGenAI({
        apiKey: apiKey,
    });

    try {
        const response = await ai.models.generateContent({
            model: model,
            contents: message,

            config: {
                systemInstruction: systemInstruction,
                temperature: 0.5,
                maxOutputTokens: 1024,
            },
        });

        return (
            response.text?.trim() ||
            "Please contact our Pronto support team."
        );

    } catch (error) {
        console.error("Gemini API Error:", error);
        throw error;
    }
}