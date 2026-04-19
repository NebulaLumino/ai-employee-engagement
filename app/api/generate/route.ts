import { NextRequest, NextResponse } from "next/server";

let openaiClient: import("openai").default | null = null;

async function getClient() {
  if (!openaiClient) {
    const OpenAI = (await import("openai")).default;
    openaiClient = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: "https://api.deepseek.com/v1",
    });
  }
  return openaiClient;
}

const SYSTEM_PROMPT = `You are an expert HR analyst and employee engagement specialist. Analyze the employee engagement survey data provided and generate a comprehensive HR report including:
1) Overall engagement score and trend over time (if multiple periods provided)
2) Quantitative breakdown: scores by question category, department, and tenure cohort
3) Sentiment analysis of free-text responses: dominant themes, emotional tone (positive/negative/mixed), and key phrases
4) Anonymous concern flagging: patterns and themes that suggest systemic issues WITHOUT identifying individuals
5) Burnout risk indicators: specific survey signals that correlate with high burnout probability
6) Department/team-level comparison with industry benchmarking context
7) Prioritized action recommendations for HR: specific, actionable steps ranked by impact and urgency
Format as a professional, presentation-ready HR report with clear sections and executive summary.`;

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();
    if (!prompt) return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    const client = await getClient();
    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: prompt },
      ],
      temperature: 0.5,
      max_tokens: 2500,
    });
    const text = completion.choices[0]?.message?.content || "No response generated.";
    return NextResponse.json({ text });
  } catch (err: unknown) {
    console.error("API error:", err);
    return NextResponse.json({ error: "Generation failed. Please try again." }, { status: 500 });
  }
}
