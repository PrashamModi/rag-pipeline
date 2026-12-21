import Groq from "groq-sdk";
import "dotenv/config";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function generateResponse(userQuery, context) {
  const response = await groq.chat.completions.create({
    messages: [
      {
        role: "system",
        content: `
                    You are a helpful AI assistant that answers
                    questions using the given context.

                    If the answer is not in the context, politely
                    say that the knowledge base does not contain it.

                    Do NOT EVER ANSWER OUT OF CONTEXT.

                    Write the answer in basic plain English.

                    Along with the answer, always give information
                    about the file and paragraph where the answer
                    was found.

                    Example:
                    Akshay Saini is a teacher who is teaching
                    Namaste AI course.

                    Always mention the source file and paragraph.
                `,
      },
      {
        role: "user",
        content: `Context: ${context}
                  Question: ${userQuery}`,
      },
    ],
    model: "openai/gpt-oss-20b",
  });
  return response.choices[0]?.message?.content || "";
}
