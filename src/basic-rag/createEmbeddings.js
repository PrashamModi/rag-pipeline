import 'dotenv/config';
import { GoogleGenAI } from "@google/genai";

export async function createEmbeddings(chunks) {
    const ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
    });

    const response = await ai.models.embedContent({
        model: 'gemini-embedding-001',
        contents: chunks, 
        config: {
            outputDimensionality: 1536,

        }
    });

    return response.embeddings.map((embedding) => embedding.values);
}