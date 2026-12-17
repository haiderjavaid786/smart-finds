export const runtime = "nodejs";

type ChatMessage = { role: "user" | "model"; parts: { text: string }[] };

export async function POST(request: Request) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    return Response.json(
      { error: "The AI assistant is not connected yet. The site owner needs to add a Gemini API key in Netlify." },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const question = typeof body?.message === "string" ? body.message.trim() : "";
    const history = Array.isArray(body?.history) ? body.history.slice(-8) : [];
    const products = Array.isArray(body?.products) ? body.products.slice(0, 20) : [];

    if (!question || question.length > 1200) {
      return Response.json({ error: "Please enter a question under 1,200 characters." }, { status: 400 });
    }

    const safeHistory: ChatMessage[] = history
      .filter((m: any) => (m?.role === "user" || m?.role === "model") && typeof m?.text === "string")
      .map((m: any) => ({ role: m.role, parts: [{ text: String(m.text).slice(0, 1200) }] }));

    const productContext = products.map((p: any) => ({
      name: String(p?.name ?? "").slice(0, 120),
      category: String(p?.category ?? "").slice(0, 80),
      description: String(p?.description ?? "").slice(0, 300),
      hasAffiliateLink: Boolean(p?.hasAffiliateLink)
    }));

    const systemPrompt = `You are Smart Finds' friendly shopping assistant. Help visitors discover products using only the catalogue provided. Be concise, helpful, and answer in the same language as the visitor. Never invent prices, stock, discounts, delivery dates, shipping countries, product specifications, warranties, or seller policies. If information is missing, say so and direct the visitor to the seller's product page. Smart Finds is an affiliate discovery site, not the seller: purchases, payments, shipping, returns and customer service are handled by the seller/platform. Disclose that Smart Finds may earn a commission from qualifying affiliate purchases at no extra cost. Never request passwords, payment card details, or sensitive personal data. Do not claim you completed a purchase or action. Catalogue: ${JSON.stringify(productContext)}`;

    const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=" + encodeURIComponent(key), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents: [...safeHistory, { role: "user", parts: [{ text: question }] }],
        generationConfig: { temperature: 0.35, maxOutputTokens: 550 }
      }),
      signal: AbortSignal.timeout(20000)
    });

    const result = await response.json();
    if (!response.ok) {
      return Response.json({ error: "The AI service is temporarily unavailable. Please try again shortly." }, { status: 502 });
    }
    const answer = result?.candidates?.[0]?.content?.parts?.map((p: any) => p.text ?? "").join("").trim();
    if (!answer) return Response.json({ error: "I couldn't prepare an answer. Please try again." }, { status: 502 });
    return Response.json({ answer });
  } catch {
    return Response.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
