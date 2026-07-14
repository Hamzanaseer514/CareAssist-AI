import Groq from "groq-sdk";
import type { Stream } from "groq-sdk/core/streaming";
import type { ChatCompletionChunk } from "groq-sdk/resources/chat/completions";
import { buildReplySystemPrompt, type ChatMessage } from "@/lib/careassist-agent";

export const runtime = "nodejs";

type ChatRequestBody = {
  messages: ChatMessage[];
};

export async function POST(req: Request) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return Response.json(
      { error: "GROQ_API_KEY is not configured on the server." },
      { status: 500 }
    );
  }

  let body: ChatRequestBody;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!Array.isArray(body.messages)) {
    return Response.json({ error: "messages must be an array." }, { status: 400 });
  }

  const groq = new Groq({ apiKey });

  let groqStream: Stream<ChatCompletionChunk>;
  try {
    groqStream = await groq.chat.completions.create({
      model: "openai/gpt-oss-120b",
      messages: [
        { role: "system", content: buildReplySystemPrompt() },
        ...body.messages.map((m) => ({ role: m.role, content: m.content })),
      ],
      temperature: 0.4,
      stream: true,
    });
  } catch (error) {
    console.error("Groq streaming request failed:", error);
    return Response.json(
      { error: "The AI receptionist is unavailable right now. Please try again." },
      { status: 502 }
    );
  }

  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        for await (const chunk of groqStream) {
          const delta = chunk.choices[0]?.delta?.content ?? "";
          if (delta) controller.enqueue(encoder.encode(delta));
        }
      } catch (error) {
        console.error("Groq stream interrupted:", error);
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache",
    },
  });
}
