import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const { question } = await req.json();

    const prompt = `
You are an Executive AI Boardroom.

Question:
${question}

Generate opinions from:

1. Research Scientist
2. Startup Founder
3. VC Investor
4. Professor
5. Future Self

For each provide:
- Position
- Reasoning
- Risks
- Vote

Then provide:

Chairman Decision:
- Final Recommendation
- Confidence Score
- Summary

Return ONLY valid JSON:

{
  "scientist": {
    "position": "",
    "reasoning": "",
    "risks": "",
    "vote": ""
  },
  "founder": {
    "position": "",
    "reasoning": "",
    "risks": "",
    "vote": ""
  },
  "investor": {
    "position": "",
    "reasoning": "",
    "risks": "",
    "vote": ""
  },
  "professor": {
    "position": "",
    "reasoning": "",
    "risks": "",
    "vote": ""
  },
  "futureSelf": {
    "position": "",
    "reasoning": "",
    "risks": "",
    "vote": ""
  },
  "chairman": {
    "decision": "",
    "confidence": 0,
    "summary": ""
  }
}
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
      `Boardroom attempt ${attempt} failed`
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
  typeof response.text === "string"
    ? response.text
    : "";

const text = raw
  .replace(/```json/g, "")
  .replace(/```/g, "")
  .trim();

    let result;

try {
  result = JSON.parse(text);
} catch (error) {
  console.error("JSON PARSE ERROR");
  console.error(text);

  return Response.json({
    success: false,
    error: "AI returned invalid format",
  });
}

    return Response.json({
      success: true,
      result,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        error: "Boardroom failed",
      },
      {
        status: 500,
      }
    );
  }
}