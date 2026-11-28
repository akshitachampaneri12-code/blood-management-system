
import OpenAI from "openai";

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

export const chatWithAI = async (req, res) => {
    try {
        const { message } = req.body;

        if (typeof message !== "string" || !message.trim()) {
            return res.status(400).json({
                message: "Please enter a message."
            });
        }

        if (message.length > 2000) {
            return res.status(400).json({
                message: "Message must be 2000 characters or fewer."
            });
        }

        const response = await openai.responses.create({
            model: "gpt-4.1-mini",
            instructions: `
                You are the AI assistant for a Blood Management System.

                Help users understand blood donation, donors, hospitals,
                blood requests, and blood distribution.

                Be friendly, clear, and concise.
                Never invent blood stock, request status, or hospital data.
                If asked for live system data, explain that live database
                access has not yet been connected.

                Do not diagnose medical conditions or promise that a blood
                group is medically suitable for a particular patient.
                Direct urgent medical questions to qualified professionals.
            `,
            input: message.trim(),
            max_output_tokens: 300
        });

        return res.status(200).json({
            reply: response.output_text
        });
    } catch (error) {
        // console.error("Chatbot error:", error);
         console.error("Chatbot error:", {
    status: error.status,
    code: error.code,
    message: error.message
});
        return res.status(500).json({
            message: "The AI assistant is temporarily unavailable."
        });
    }
};
