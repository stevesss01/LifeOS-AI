import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const { history } = await req.json();

    const prompt = `
You are an advanced AI Digital Twin.

Analyze the user's mission history and identify:

- Personality traits
- Strengths
- Weaknesses
- Opportunities
- Blind spots
- Most important next career move

Mission History:
${JSON.stringify(history)}

Return ONLY valid JSON.

{
  "personality": "",
  "strengths": [
    ""
  ],
  "weaknesses": [
    ""
  ],
  "opportunities": [
    ""
  ],
  "blind_spots": [
    ""
  ],
  "next_move": ""
}

Requirements:

- Be specific.
- Be realistic.
- Use evidence from mission history.
- Strengths must contain at least 5 items.
- Weaknesses must contain at least 3 items.
- Opportunities must contain at least 5 items.
- Blind spots must contain at least 3 items.
- Next move should be a detailed recommendation.
- Return JSON only.
`;

    let response: any;

    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: prompt,
        });

        break;
      } catch (error) {
        console.log(
          `Twin attempt ${attempt} failed`
        );

        if (attempt === 3) {
          throw error;
        }

        await new Promise((resolve) =>
          setTimeout(resolve, 2000)
        );
      }
    }

    const raw =
      typeof response?.text === "string"
        ? response.text
        : "";

    if (!raw) {
      throw new Error("Empty AI response");
    }

    const jsonStart = raw.indexOf("{");
    const jsonEnd = raw.lastIndexOf("}");

    const cleaned =
      jsonStart !== -1 &&
      jsonEnd !== -1
        ? raw.slice(jsonStart, jsonEnd + 1)
        : raw;

    let result;

    try {
      result = JSON.parse(cleaned);
    } catch {
      console.error(
        "DIGITAL TWIN JSON PARSE ERROR"
      );
      console.error(cleaned);

      result = {
        personality:
          "Unable to determine personality profile.",
        strengths: [],
        weaknesses: [],
        opportunities: [],
        blind_spots: [],
        next_move:
          "Try generating the twin again.",
      };
    }

    result.strengths = Array.isArray(
      result.strengths
    )
      ? result.strengths
      : [];

    result.weaknesses = Array.isArray(
      result.weaknesses
    )
      ? result.weaknesses
      : [];

    result.opportunities = Array.isArray(
      result.opportunities
    )
      ? result.opportunities
      : [];

    result.blind_spots = Array.isArray(
      result.blind_spots
    )
      ? result.blind_spots
      : [];

    return Response.json({
      success: true,
      result,
    });
  } catch (error) {
    console.error("TWIN ERROR");
    console.error(error);

    return Response.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Twin generation failed",
      },
      {
        status: 500,
      }
    );
  }
}