import { getCloudflareContext } from "@opennextjs/cloudflare";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

type ChatMessage = { role: "user" | "assistant"; content: string };
type AIResponse = { response?: string; result?: { response?: string } };

export async function POST(request: Request) {
  try {
    const body = await request.json() as { messages?: ChatMessage[]; language?: string };
    const messages = Array.isArray(body.messages) ? body.messages.slice(-8) : [];
    if (!messages.length || messages.some((m) =>
      !m || !["user", "assistant"].includes(m.role) ||
      typeof m.content !== "string" || m.content.length > 1200
    )) {
      return NextResponse.json({ error: "Please send a valid message (up to 1,200 characters)." }, { status: 400 });
    }

    const { env } = getCloudflareContext();
    const runtime = env as unknown as {
      AI: { run: (model: string, input: Record<string, unknown>) => Promise<AIResponse> };
      DB: {
        prepare: (sql: string) => {
          bind: (...values: (string | number)[]) => {
            all: <T>() => Promise<{ results: T[] }>;
            first: <T>() => Promise<T | null>;
            run: () => Promise<unknown>;
          };
          all: <T>() => Promise<{ results: T[] }>;
        };
      };
    };
    const products = await runtime.DB.prepare(
      "SELECT name, category, description FROM products WHERE published = 1 ORDER BY featured DESC, created_at DESC LIMIT 12"
    ).all<{ name: string; category: string; description: string }>();

    const ip = request.headers.get("cf-connecting-ip") || "unknown";
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(ip));
    const ipHash = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
    const now = Math.floor(Date.now() / 1000);
    const limit = await runtime.DB.prepare("SELECT window_started_at, request_count FROM ai_chat_limits WHERE ip_hash = ?").bind(ipHash).first<{window_started_at:number;request_count:number}>();
    if (limit && now - limit.window_started_at < 60 && limit.request_count >= 12) {
      return NextResponse.json({ error: "Please wait a moment before sending another message." }, { status: 429 });
    }
    await runtime.DB.prepare("INSERT INTO ai_chat_limits (ip_hash, window_started_at, request_count) VALUES (?, ?, 1) ON CONFLICT(ip_hash) DO UPDATE SET window_started_at = CASE WHEN ? - window_started_at >= 60 THEN ? ELSE window_started_at END, request_count = CASE WHEN ? - window_started_at >= 60 THEN 1 ELSE request_count + 1 END")
      .bind(ipHash, now, now, now, now).run();

    const language = typeof body.language === "string" ? body.language.slice(0, 12) : "auto";
    const system = [
      "You are Smart Finds' friendly shopping discovery assistant.",
      "Help visitors understand the products and categories shown on Smart Finds.",
      "Only claim product details that appear in the supplied catalogue. If a detail is missing, say so honestly.",
      "Do not invent prices, stock, ratings, shipping times, warranties, or affiliate links.",
      "Be concise, helpful, and transparent that some product links may be affiliate links.",
      "Reply in the visitor's language. If language is 'auto', detect the language of their latest message.",
      "Supported interface languages include English, Urdu, Spanish, Russian, Arabic, Hindi, and French.",
      "Never ask for passwords, payment card details, or sensitive personal information.",
      "Visitor language: " + language,
      "Current published catalogue: " + JSON.stringify(products.results)
    ].join("\n");

    const result = await runtime.AI.run("@cf/meta/llama-3.1-8b-instruct-fast", {
      messages: [
        { role: "system", content: system },
        ...messages.map((m) => ({ role: m.role, content: m.content }))
      ],
      max_tokens: 500,
      temperature: 0.3
    });

    const reply = result.response ?? result.result?.response;
    if (!reply) throw new Error("The AI service returned an empty response.");
    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Smart Finds AI chat failed:", error);
    return NextResponse.json(
      { error: "The assistant is temporarily unavailable. Please try again shortly." },
      { status: 503 }
    );
  }
}
