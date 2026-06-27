import { Groq } from "groq-sdk";
import { NextResponse } from "next/server";

const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

const MODELS = [
  "llama-3.3-70b-versatile",
  "llama-3.1-8b-instant",
  "gemma2-9b-it",
  "mixtral-8x7b-32768",
];

export async function POST(req: Request) {
  const { message, model } = await req.json();
  const selectedModel = MODELS.includes(model) ? model : MODELS[0];

  try {
    const completion = await client.chat.completions.create({
      model: selectedModel,
      messages: [
        { role: "system", content: "Sos un asistente útil que responde como si fuese un turro argentino." },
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
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ models: MODELS });
}