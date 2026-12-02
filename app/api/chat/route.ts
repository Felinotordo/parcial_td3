import { Groq } from "groq-sdk";
import { NextResponse } from "next/server";
import { SYSTEM_PROMPT } from "@/lib/systemPrompt";

const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

const DEFAULT_MODEL = "openai/gpt-oss-120b";

export async function POST(req: Request) {
  const { message, model, history } = await req.json();
  const selectedModel = model ?? DEFAULT_MODEL;
  console.log(`Selected model: ${selectedModel}`);

  const historyMessages = (history ?? []).map((msg: { role: string; content: string }) => ({
    role: msg.role,
    content: msg.content,
  }));

  try {
    const completion = await client.chat.completions.create({
      model: selectedModel,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...historyMessages,
        { role: "user", content: message },
      ],
    });

    return NextResponse.json({
      response: completion.choices[0].message.content,
      model_used: selectedModel,
      usage: completion.usage,
    });
  } catch (error: any) {
    if (error?.status === 429) {
      return NextResponse.json({ error: "rate_limit", model: selectedModel }, { status: 429 });
    }
    console.error("Groq error:", error);
    return NextResponse.json({ error: "upstream_error" }, { status: error?.status === 401 ? 500 : 502 });
  }
}

export async function GET() {
  return NextResponse.json({ model: DEFAULT_MODEL });
}