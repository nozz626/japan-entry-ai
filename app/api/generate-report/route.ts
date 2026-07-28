import { GoogleGenAI } from "@google/genai";

export const runtime = "nodejs";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function POST(request: Request) {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return Response.json(
        { error: "Missing GEMINI_API_KEY in .env.local." },
        { status: 500 }
      );
    }

    const body = await request.json();

    const prompt = `
You are a market-entry analyst specializing in Japan.

Create a structured first-draft Japan market-entry brief using the user's information.

User information:
Product or service: ${body.product}
Country of origin: ${body.country}
Industry: ${body.industry}
Target customer: ${body.targetCustomer}
Current stage: ${body.stage}
Main goal: ${body.goal}
Information available: ${body.availableInfo}
Biggest concern: ${body.concern}

Rules:
- If information is missing, make cautious assumptions and clearly mark them.
- Do not invent precise market statistics.
- Do not claim regulatory certainty.
- Give practical next steps.
- Write in clear business English.
- Keep the report practical for small businesses, student entrepreneurs, and early-stage teams.
- Make the output specific to the user's product, not generic.
- Format the output in this exact structure:

1. Executive Summary
2. Target Customer Hypothesis
3. Japan Fit Score out of 100
4. Score Breakdown:
   - Customer Fit
   - Localization Difficulty
   - Competition Intensity
   - Channel Feasibility
   - Pricing Risk
   - Data Confidence
5. Competitor Landscape
6. Localization Risks
7. Recommended Positioning
8. Go-to-Market Path
9. 30/60/90-Day Action Plan
10. Data Gaps to Verify
11. Recommended Sources to Check

For Recommended Sources to Check, include relevant source categories such as JETRO, e-Stat, METI, Consumer Affairs Agency, PMDA, J-PlatPat, company websites, marketplace reviews, and local customer interviews depending on the product type.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
    });

    return Response.json({
      report: response.text ?? "No report was generated.",
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      { error: "Failed to generate report." },
      { status: 500 }
    );
  }
}