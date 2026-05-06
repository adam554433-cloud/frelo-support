import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";
import { categories } from "@/data/articles";

const client = new Anthropic();

const ARTICLES_CONTEXT = categories
  .flatMap((cat) =>
    cat.articles.map(
      (a) => `[${cat.slug}/${a.slug}] "${a.title}" — ${a.excerpt}`
    )
  )
  .join("\n");

const SYSTEM_PROMPT = `You are a friendly help center assistant for Frelo — a premium creatine chocolate supplement.

Available articles:
${ARTICLES_CONTEXT}

When answering:
- Be brief and direct (1-3 sentences max)
- Use the user's language (if they write in Hebrew, reply in Hebrew; if English, reply in English)
- Identify the single most relevant article slug from the list above

Return ONLY valid JSON, no markdown, no extra text:
{"answer": "your brief answer here", "slug": "category-slug/article-slug"}

If no article is relevant, use: {"answer": "your answer", "slug": null}`;

export async function POST(req: NextRequest) {
  const origin = req.headers.get("origin") ?? "";
  const allowed =
    origin.includes("tryfrelo.com") ||
    origin.includes("localhost") ||
    origin.includes("myshopify.com");

  const headers = {
    "Access-Control-Allow-Origin": allowed ? origin : "https://tryfrelo.com",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };

  if (req.method === "OPTIONS") {
    return new NextResponse(null, { status: 204, headers });
  }

  const { query } = await req.json();
  if (!query?.trim()) {
    return NextResponse.json({ error: "No query" }, { status: 400, headers });
  }

  const message = await client.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 256,
    system: SYSTEM_PROMPT,
    messages: [{ role: "user", content: query.trim() }],
  });

  const raw = (message.content[0] as { text: string }).text.trim();
  const parsed = JSON.parse(raw);

  return NextResponse.json(parsed, { headers });
}

export async function OPTIONS(req: NextRequest) {
  const origin = req.headers.get("origin") ?? "";
  return new NextResponse(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}
