import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const form = await req.json();
    const childAge = form["childAge"];
    const challenge = form["challenge"];
    const style = form["style"];
    const familyStructure = form["familyStructure"];
    const neurodivergence = form["neurodivergence"];
    const parentState = form["parentState"];
    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: "https://api.deepseek.com/v1",
    });

    const systemPrompt = "You are an expert parenting coach. Generate: (1) Developmental stage overview, (2) Why this behavior is happening, (3) 2-3 evidence-based strategy options with pros/cons, (4) Exact phrases to say, (5) What NOT to do list, (6) Co-parenting notes if applicable, (7) Self-care for the parent, (8) When to seek professional help, (9) Recommended childrens books. Format as markdown.";

    const userPrompt = [
      childAge ? `child age(s): ${childAge}` : "",
      challenge ? `parenting challenge: ${challenge}` : "",
      style ? `parenting style preference: ${style}` : "",
      familyStructure ? `family structure: ${familyStructure}` : "",
      neurodivergence ? `neurodivergence considerations: ${neurodivergence}` : "",
      parentState ? `parent emotional state: ${parentState}` : "",
    ].filter(Boolean).join("\n");

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      max_tokens: 1200,
    });

    const output = completion.choices[0]?.message?.content || "No response generated.";

    return NextResponse.json({ output });
  } catch (err: unknown) {
    console.error("Generation error:", err);
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
