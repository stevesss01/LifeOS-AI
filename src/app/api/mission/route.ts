import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

type MissionResult = {
  title: string;
  summary: string;
  tasks: string[];
  skills: string[];
  recommendations: string[];
  outcome: string;
  confidence: number;
  difficulty: string;
  timeline: string;
};

export async function POST(req: Request) {
  try {
    const { mission } = await req.json();

    if (!mission?.trim()) {
      return Response.json(
        {
          success: false,
          error: "Mission is required",
        },
        {
          status: 400,
        }
      );
    }

    const prompt = `
You are a CEO, AI strategist, startup advisor, and technology consultant with 20+ years of experience.

Mission:
${mission}

User Profile:
ECE student interested in AI Research, Internships, Startups, Python, React and Machine Learning.

Return ONLY valid JSON.

{
  "title": "string",
  "summary": "string",
  "tasks": ["string"],
  "skills": ["string"],
  "recommendations": ["string"],
  "outcome": "string",
  "confidence": 85,
  "difficulty": "Medium",
  "timeline": "3 Months"
}

Requirements:

- Professional executive-level analysis
- Detailed summary
- Minimum 8 tasks
- Minimum 6 skills
- Minimum 5 recommendations
- Realistic outcome

IMPORTANT:

tasks must be an array of strings.
skills must be an array of strings.
recommendations must be an array of strings.



Correct:
["Learn Python", "Build AI Projects"]

Incorrect:
[
  {
    "priority": "High",
    "description": "Learn Python"
  }
]
`;

    console.log("MISSION RECEIVED:", mission);
    console.log(
      "API KEY EXISTS:",
      !!process.env.GEMINI_API_KEY
    );

    let response: any;

    try {
      response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });
    } catch (error) {
      console.log(
        "Primary model unavailable. Switching to fallback."
      );

      response = await ai.models.generateContent({
        model: "gemini-1.5-flash",
        contents: prompt,
      });
    }

    const raw =
      typeof response?.text === "string"
        ? response.text
        : "";

    if (!raw) {
      throw new Error("Empty AI response");
    }

    const cleaned = raw
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    let result: MissionResult;

    try {
      result = JSON.parse(cleaned);
    } catch {
      console.error("JSON PARSE ERROR");
      console.error(cleaned);

      result = {
        title: mission,
        summary:
          "AI returned an unexpected format. Showing raw response.",
        tasks: [
          "Review generated analysis",
          "Create execution plan",
          "Prioritize highest-impact activities",
        ],
        skills: [
          "Problem Solving",
          "Communication",
          "Research",
        ],
        recommendations: [
          "Validate findings manually",
        ],
        outcome: cleaned,
        confidence: 50,
        difficulty: "Unknown",
        timeline: "Unknown",
      };
    }

    result.tasks = Array.isArray(result.tasks)
      ? result.tasks
      : [];

    result.skills = Array.isArray(result.skills)
      ? result.skills
      : [];

    result.recommendations = Array.isArray(
      result.recommendations
    )
      ? result.recommendations
      : [];

    return Response.json({
      success: true,
      result,
    });
  } catch (error) {
    console.error("MISSION ERROR");
    console.error(error);

    return Response.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Mission failed",
      },
      {
        status: 500,
      }
    );
  }
}