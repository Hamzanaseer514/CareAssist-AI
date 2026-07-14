import Groq from "groq-sdk";
import {
  ACTION_SCHEMA,
  buildActionSystemPrompt,
  type BookingAction,
  type ChatMessage,
} from "@/lib/careassist-agent";

export const runtime = "nodejs";

type ActionRequestBody = {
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

  let body: ActionRequestBody;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!Array.isArray(body.messages) || body.messages.length === 0) {
    return Response.json({ error: "messages must be a non-empty array." }, { status: 400 });
  }

  const groq = new Groq({ apiKey });

  try {
    const completion = await groq.chat.completions.create({
      model: "openai/gpt-oss-120b",
      messages: [
        { role: "system", content: buildActionSystemPrompt() },
        ...body.messages.map((m) => ({ role: m.role, content: m.content })),
      ],
      temperature: 0,
      response_format: {
        type: "json_schema",
        json_schema: { name: "careassist_action", schema: ACTION_SCHEMA },
      },
    });

    const raw = completion.choices[0]?.message?.content ?? "{}";
    const parsed = JSON.parse(raw) as { action: BookingAction; conversationEnded: boolean };

    return Response.json(parsed);
  } catch (error) {
    console.error("Groq action classification failed:", error);
    // Non-fatal: the reply already reached the patient, so degrade to "no action"
    // rather than surfacing an error for a background classification step.
    return Response.json({ action: null, conversationEnded: false });
  }
}
