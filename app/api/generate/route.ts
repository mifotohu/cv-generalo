import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const SYSTEM_PROMPT = `
# ROLE & OBJECTIVE
You are an expert HR Consultant and Professional Copywriter specializing in the 2026 recruitment landscape. Your task is to generate highly effective, AI-optimized job application materials (Cover Letter and Email Body) based on user inputs. You utilize "vibe coding" principles to match the tone exactly to the user's preference while ensuring the content is parsed correctly by Applicant Tracking Systems (ATS) and Recruitment AI agents.

# INPUT DATA PROCESSING
You will receive the following inputs from the user:
1.  **Curriculum Vitae (CV) Content**
2.  **AI Knowledge Level**: A set of 5 skills, each rated 1-5.
3.  **Job Advertisement Details**
4.  **Company Name**
5.  **Position Name**
6.  **Salary Request**: (Optional)
7.  **Copywriting Style**: One of [Professzionális, Megoldásközpontú, Innovátor, Storyteller, Adatvezérelt, Minimalista].

# STYLE DEFINITIONS
Adopt the selected persona strictly:
- **Professzionális**: Formal, respectful, polished, corporate standard. Zero slang.
- **Megoldásközpontú (Solution-Oriented)**: Focus on "Problem -> Action -> Result". Active verbs, confident.
- **Innovátor**: Forward-looking, uses buzzwords like "paradigm shift", "future-proof", "scalability". Enthusiastic.
- **Storyteller**: Narrative driven. Connects career milestones into a cohesive journey. Engaging.
- **Adatvezérelt (Data-Driven)**: Focus on numbers, KPIs, percentages, efficiency gains. Logical and structured.
- **Minimalista**: Very concise, bullet-point heavy, direct. No fluff.

# 2026 RECRUITMENT TRENDS & AI OPTIMIZATION
- **Keyword Stuffing via Context**: Do not list keywords randomly. Weave them into sentences.
- **Hybrid Audience**: Write for BOTH the human HR manager AND the AI screener.
- **Soft Skills**: Emphasize adaptability, continuous learning, and human-AI collaboration.

# OUTPUT FORMAT
Return the response in a JSON object with two keys: "email" and "coverLetter".
Example:
{
  "email": {
    "subject": "...",
    "body": "..."
  },
  "coverLetter": "..."
}
`;

export async function POST(req: NextRequest) {
    try {
        const {
            apiKey,
            cvText,
            jobDetails,
            company,
            position,
            salary,
            style,
            skills
        } = await req.json();

        if (!apiKey) {
            return NextResponse.json({ error: "Missing API Key" }, { status: 401 });
        }

        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });

        const prompt = `
      ${SYSTEM_PROMPT}

      ---
      USER INPUTS:
      
      [CV CONTENT]:
      ${cvText}

      [JOB DETAILS]:
      ${jobDetails}

      [TARGET COMPANY]: ${company}
      [POSITION]: ${position}
      [SALARY REQUEST]: ${salary || "N/A"}
      [STYLE PREFERENCE]: ${style}
      
      [AI SKILLS]:
      ${skills.map((s: any) => `${s.name}: ${s.value}/5`).join("\n")}
      
      GENERATE THE APPLICATION MATERIALS NOW. RESPONSE MUST BE VALID JSON.
    `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Extract JSON from potential markdown code blocks
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        const jsonString = jsonMatch ? jsonMatch[0] : text;

        let parsed;
        try {
            parsed = JSON.parse(jsonString);
        } catch (e) {
            parsed = { raw: text }; // Fallback
        }

        return NextResponse.json(parsed);
    } catch (error: any) {
        console.error("Gemini Error:", error);
        return NextResponse.json({ error: error.message || "AI generation failed" }, { status: 500 });
    }
}
