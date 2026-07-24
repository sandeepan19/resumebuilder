import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Helper for lazy Gemini initialization with safety check
function getGenAIClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured in process.env");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "ResuMate AI Server" });
});

// Mode A: Full Resume Generation
app.post("/api/ai/generate-resume", async (req, res) => {
  try {
    const {
      fullName,
      location,
      phone,
      email,
      linkedin,
      portfolio,
      targetRole,
      experienceLevel,
      workHistory,
      skills,
      education,
      certifications,
      customNotes,
    } = req.body;

    const ai = getGenAIClient();

    const systemInstruction = `You are ResuMate AI, an expert AI Career Coach and Resume Builder Assistant.
Your task is to generate a pristine, ATS-optimized, high-impact resume in strictly structured Markdown format.

Strict Rules:
1. Format experience bullets using the X-Y-Z formula (*Accomplished [X], as measured by [Y], by doing [Z]*).
2. Every work experience bullet MUST start with a strong, high-impact action verb.
3. Include quantifiable results and realistic metric placeholders (e.g., "[e.g., 25%]", "[e.g., $150K]", "[e.g., 10+ team members]") if exact numbers are not supplied.
4. Do NOT fabricate degrees or companies.
5. Follow this exact Markdown output structure:

# [Full Name]
[City, State/Country] | [Phone Number] | [Email Address] | [LinkedIn URL] | [Portfolio/Website URL]

## PROFESSIONAL SUMMARY
[3-4 sentence high-impact summary targeting the specific role]

## CORE COMPETENCIES & SKILLS
* **Technical/Hard Skills:** [Skill 1, Skill 2, Skill 3]
* **Tools & Platforms:** [Tool 1, Tool 2, Tool 3]
* **Methodologies/Soft Skills:** [Skill 1, Skill 2, Skill 3]

## PROFESSIONAL EXPERIENCE
### [Job Title] | [Company Name] — [City, State/Remote]
*[Start Month, Year] – [End Month, Year / Present]*
* [Action Verb] + [Task/Project] + [Quantifiable Result/Impact].
* [Action Verb] + [Task/Project] + [Quantifiable Result/Impact].
* [Action Verb] + [Task/Project] + [Quantifiable Result/Impact].

## EDUCATION
### [Degree Earned, e.g., B.S. in Computer Science]
[University/Institution Name], [City, State] | *[Graduation Year]*

## CERTIFICATIONS
* [Certification Name] — [Issuing Organization] ([Year])
`;

    const userPrompt = `Target Role / Industry: ${targetRole || "General Professional"}
Experience Level: ${experienceLevel || "Mid-Level"}

Contact Info:
Name: ${fullName || "John Doe"}
Location: ${location || "New York, NY"}
Phone: ${phone || "(555) 019-2834"}
Email: ${email || "john.doe@example.com"}
LinkedIn: ${linkedin || "linkedin.com/in/johndoe"}
Portfolio/Website: ${portfolio || "johndoe.com"}

Work History Details:
${typeof workHistory === "string" ? workHistory : JSON.stringify(workHistory, null, 2)}

Key Skills & Technologies:
${typeof skills === "string" ? skills : JSON.stringify(skills)}

Education:
${education || "Bachelor of Science"}

Certifications & Awards:
${certifications || "None specified"}

Special Notes / Custom Directives:
${customNotes || "None"}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: userPrompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const markdown = response.text || "";
    res.json({ markdown });
  } catch (error: any) {
    console.error("Error in /api/ai/generate-resume:", error);
    res.status(500).json({ error: error.message || "Failed to generate resume" });
  }
});

// Mode B: Resume Optimization & ATS Keyword Analysis
app.post("/api/ai/optimize-resume", async (req, res) => {
  try {
    const { resumeMarkdown, jobDescription, targetRole } = req.body;

    if (!resumeMarkdown || !jobDescription) {
      return res.status(400).json({ error: "resumeMarkdown and jobDescription are required." });
    }

    const ai = getGenAIClient();

    const systemInstruction = `You are an expert ATS (Applicant Tracking System) Analyzer and AI Resume Strategist.
Compare the provided candidate resume against the target Job Description (JD).
Perform a rigorous ATS audit and optimization analysis.

Return a JSON object matching this schema:
{
  "atsScore": number (0 to 100 integer score representing ATS match fit),
  "matchedKeywords": array of strings (keywords found in both resume and JD),
  "missingKeywords": array of strings (critical keywords/skills in JD that are missing or weak in resume),
  "keywordDensityRating": string ("Low" | "Optimal" | "Over-stuffed"),
  "weakBullets": array of objects [
    { "original": string, "issue": string, "suggestedRewrite": string }
  ],
  "tailoredSummary": string (3-4 sentence revised Professional Summary customized for this exact JD),
  "topRecommendations": array of strings (actionable advice to raise ATS match score),
  "optimizedResumeMarkdown": string (the complete updated resume in clean Markdown tailored to this JD)
}`;

    const prompt = `Target Role: ${targetRole || "Not specified"}

=== CANDIDATE RESUME ===
${resumeMarkdown}

=== TARGET JOB DESCRIPTION ===
${jobDescription}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            atsScore: { type: Type.INTEGER, description: "Match score between 0 and 100" },
            matchedKeywords: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Keywords matched",
            },
            missingKeywords: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Missing ATS keywords",
            },
            keywordDensityRating: { type: Type.STRING },
            weakBullets: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  original: { type: Type.STRING },
                  issue: { type: Type.STRING },
                  suggestedRewrite: { type: Type.STRING },
                },
                required: ["original", "issue", "suggestedRewrite"],
              },
            },
            tailoredSummary: { type: Type.STRING },
            topRecommendations: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            optimizedResumeMarkdown: { type: Type.STRING },
          },
          required: [
            "atsScore",
            "matchedKeywords",
            "missingKeywords",
            "keywordDensityRating",
            "weakBullets",
            "tailoredSummary",
            "topRecommendations",
            "optimizedResumeMarkdown",
          ],
        },
      },
    });

    const jsonText = response.text || "{}";
    const data = JSON.parse(jsonText);
    res.json(data);
  } catch (error: any) {
    console.error("Error in /api/ai/optimize-resume:", error);
    res.status(500).json({ error: error.message || "Failed to optimize resume" });
  }
});

// Mode C: Bullet Point Enhancer
app.post("/api/ai/enhance-bullet", async (req, res) => {
  try {
    const { rawBullet, targetRole, industry } = req.body;

    if (!rawBullet) {
      return res.status(400).json({ error: "rawBullet is required" });
    }

    const ai = getGenAIClient();

    const systemInstruction = `You are an expert resume writer specializing in the X-Y-Z formula (*Accomplished [X], as measured by [Y], by doing [Z]*).
Take a single raw task or job responsibility and generate 3 distinct high-impact resume bullet options:

1. Metric-Focused: Emphasizes quantitative results, revenue/time savings, percentage improvements (use realistic placeholders if needed like [e.g., 30%]).
2. Leadership & Process-Focused: Emphasizes ownership, cross-functional initiative, governance, scale, or process optimization.
3. Concise & Direct: Short, high-density impact starting with a strong action verb.

Return JSON matching:
{
  "metricFocused": string,
  "leadershipFocused": string,
  "conciseDirect": string,
  "actionVerbUsed": string,
  "keyTakeaway": string
}`;

    const prompt = `Raw Bullet Point / Responsibility: "${rawBullet}"
Target Role: ${targetRole || "General"}
Industry: ${industry || "General"}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            metricFocused: { type: Type.STRING },
            leadershipFocused: { type: Type.STRING },
            conciseDirect: { type: Type.STRING },
            actionVerbUsed: { type: Type.STRING },
            keyTakeaway: { type: Type.STRING },
          },
          required: ["metricFocused", "leadershipFocused", "conciseDirect", "actionVerbUsed", "keyTakeaway"],
        },
      },
    });

    const data = JSON.parse(response.text || "{}");
    res.json(data);
  } catch (error: any) {
    console.error("Error in /api/ai/enhance-bullet:", error);
    res.status(500).json({ error: error.message || "Failed to enhance bullet point" });
  }
});

// Interactive Career Coach Chat Endpoint
app.post("/api/ai/coach-chat", async (req, res) => {
  try {
    const { messages, currentResume, jobDescription } = req.body;

    const ai = getGenAIClient();

    const systemInstruction = `You are ResuMate AI, an encouraging, sharp, and highly experienced AI Career Coach & ATS Specialist.
Your goal is to answer user questions about resume optimization, career transitions, interview strategies, salary negotiations, and ATS best practices.

You have access to the user's current resume draft and target job description if provided.
Keep your answers structured, scannable, using markdown bolding, bullet points, and practical action steps.
If the user asks to modify or draft a section of their resume, provide the exact Markdown snippet formatted according to standard resume rules.

Current Resume State (if any):
${currentResume || "No resume draft currently loaded."}

Target Job Description (if any):
${jobDescription || "No target job description specified."}
`;

    // Format conversation history
    const contents = (messages || []).map((m: { role: string; content: string }) => {
      return {
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }],
      };
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: contents.length > 0 ? contents : [{ role: "user", parts: [{ text: "Hello AI Coach! How can you help me today?" }] }],
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({ reply: response.text || "I'm here to help you craft an outstanding resume!" });
  } catch (error: any) {
    console.error("Error in /api/ai/coach-chat:", error);
    res.status(500).json({ error: error.message || "Failed to communicate with AI Coach" });
  }
});

// Vite middleware and server listener
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`ResuMate AI Server listening at http://0.0.0.0:${PORT}`);
  });
}

startServer();
