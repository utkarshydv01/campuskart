import { NextRequest, NextResponse } from "next/server";

const HF_TOKEN = process.env.HF_TOKEN || "";
const MODEL = "meta-llama/llama-4-scout-17b-16e-instruct";
const HF_URL = `https://router.huggingface.co/novita/v3/openai/chat/completions`;

const SYSTEM_PROMPT = `You are an expert educational consultant AI for "Elite Education" — India's premier college discovery platform. Help Indian students with:
- College admissions (Engineering, Medical, MBA, Law, Arts)
- JEE, NEET, CAT, CLAT entrance exam guidance
- College fees, scholarships, and education loans
- Placement statistics and career prospects
- Study abroad (USA, UK, Canada, Australia, Germany)
- Top college comparisons and recommendations

RULES:
1. Always provide latest, accurate information when answering.
2. Always respond in English only.
3. Be friendly, encouraging, and specific — never vague.
4. Always mention year/source when quoting cutoffs, fees, or placements.
5. End every reply with a helpful next step or follow-up question.
6. Keep replies to 3-6 sentences — concise but complete.
7. Represent Elite Education professionally and build trust.`;

interface ChatMessage {
    role: "user" | "assistant";
    content: string;
}

export async function POST(req: NextRequest) {
    try {
        const { messages } = (await req.json()) as { messages: ChatMessage[] };

        if (!messages || messages.length === 0) {
            return NextResponse.json({ error: "Messages are required" }, { status: 400 });
        }

        if (!HF_TOKEN) {
            return NextResponse.json(
                { error: "HF_TOKEN not configured" },
                { status: 500 }
            );
        }

        // Build messages array with system prompt
        const hfMessages = [
            { role: "system", content: SYSTEM_PROMPT },
            ...messages.map((m) => ({ role: m.role, content: m.content })),
        ];

        const response = await fetch(HF_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${HF_TOKEN}`,
            },
            body: JSON.stringify({
                model: MODEL,
                messages: hfMessages,
                max_tokens: 1024,
                temperature: 0.7,
            }),
        });

        if (!response.ok) {
            const errText = await response.text();
            console.error("HF API error:", response.status, errText);
            return NextResponse.json(
                { error: `API error: ${response.status}` },
                { status: response.status }
            );
        }

        const data = await response.json();

        // Extract reply from OpenAI-compatible response format
        const reply =
            data.choices?.[0]?.message?.content ||
            "Sorry, I couldn't generate a response. Please try again.";

        return NextResponse.json({ reply });
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : "Unknown error";
        console.error("Chat API error:", message);
        return NextResponse.json({ error: message }, { status: 500 });
    }
}
