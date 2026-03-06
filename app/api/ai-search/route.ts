import { NextRequest, NextResponse } from "next/server";
import { HfInference } from "@huggingface/inference";
import collegesData from "@/data/colleges.json";

interface CollegeEntry {
    Name: string;
    Location: string;
    Course: string;
    Fees: string;
    Duration: string;
    URL: string;
    Mode_of_Examination: string;
    Cutoff_Criteria: string;
    Last_Date_to_Apply: string;
    Average_Package?: string;
    logo_url?: string;
    campus_image?: string;
    nirf_rank?: number | string;
}

const allColleges = collegesData as CollegeEntry[];

// Build a compact summary of the dataset for the prompt
function buildDataSummary(): string {
    return allColleges
        .map(
            (c, i) =>
                `${i + 1}. ${c.Name} | ${c.Location} | ${c.Course} | Fees: ₹${c.Fees} | Pkg: ${c.Average_Package || "N/A"}`
        )
        .join("\n");
}

const dataSummary = buildDataSummary();

export async function GET(req: NextRequest) {
    const query = new URL(req.url).searchParams.get("q")?.trim();

    if (!query || query.length < 2) {
        return NextResponse.json({ suggestions: [] });
    }

    const hfToken = process.env.HF_TOKEN;

    // Smart fallback search — tokenizes query and scores results
    const smartSearch = (q: string): CollegeEntry[] => {
        const words = q.toLowerCase().split(/\s+/).filter(w => w.length >= 2);
        // Common abbreviation expansions
        const expansions: Record<string, string[]> = {
            "ai": ["artificial intelligence"],
            "cs": ["computer science"],
            "it": ["information technology"],
            "ml": ["machine learning"],
            "ds": ["data science"],
        };

        const expandedWords = words.flatMap(w => expansions[w] ? [w, ...expansions[w]] : [w]);

        const scored = allColleges.map(c => {
            const text = `${c.Name} ${c.Course} ${c.Location} ${c.Fees} ${c.Average_Package || ""}`.toLowerCase();
            let score = 0;
            for (const word of expandedWords) {
                if (text.includes(word)) score++;
            }
            return { college: c, score };
        });

        return scored
            .filter(s => s.score > 0)
            .sort((a, b) => b.score - a.score)
            .slice(0, 6)
            .map(s => s.college);
    };

    if (!hfToken) {
        const results = smartSearch(query);
        return NextResponse.json({ suggestions: results, source: "fallback" });
    }

    try {
        const hf = new HfInference(hfToken);

        const response = await hf.chatCompletion({
            model: "Qwen/Qwen2.5-72B-Instruct",
            messages: [
                {
                    role: "system",
                    content: "You are a college search assistant. You must return ONLY a strict JSON array of up to 6 college names based on the user's query and the provided dataset. Do not include any other text, explanation, conversational filler, or markdown formatting outside the JSON array. Example: [\"College A\", \"College B\"]"
                },
                {
                    role: "user",
                    content: `Dataset:\n${dataSummary}\n\nQuery: "${query}"\n\nReturn ONLY a JSON array of the top 6 matching college names.`
                }
            ],
            max_tokens: 150,
            temperature: 0.1,
        });

        const text = response.choices[0].message.content?.trim() || "[]";

        // Extract JSON array from the response
        const jsonMatch = text.match(/\[[\s\S]*\]/);
        if (!jsonMatch) {
            return NextResponse.json({ suggestions: [], source: "ai" });
        }

        const names: string[] = JSON.parse(jsonMatch[0]);

        // Map names back to full college objects
        const suggestions = names
            .map((name) =>
                allColleges.find(
                    (c) => c.Name.toLowerCase() === name.toLowerCase()
                )
            )
            .filter(Boolean)
            .slice(0, 6) as CollegeEntry[];

        return NextResponse.json({ suggestions, source: "ai" });
    } catch (error) {
        console.error("Gemini AI search error:", error);
        // Fallback to smart search on error
        const results = smartSearch(query);
        return NextResponse.json({ suggestions: results, source: "fallback" });
    }
}
