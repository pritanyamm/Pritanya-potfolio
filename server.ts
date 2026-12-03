/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express, { NextFunction, Request, Response } from "express";
import path from "path";
import crypto from "crypto";
import dotenv from "dotenv";
import { Content, GoogleGenAI, ThinkingLevel } from "@google/genai";
import { createServer as createViteServer } from "vite";

if (process.env.NODE_ENV !== "production") {
  dotenv.config();
}

const PORTFOLIO_CONTEXT = `
=== PRITANYA M M — PORTFOLIO SOURCE OF TRUTH ===

PROFILE & FOCUS:
- Name: Pritanya M M
- Role Headline: AI & Data Science Developer (Machine Learning | Data Analytics | Full-Stack Development)
- Summary: Final-year Artificial Intelligence and Machine Learning engineering graduate passionate about building intelligent solutions through Machine Learning, Data Analytics, and Full-Stack Development.
- Focus Areas:
  1. Machine Learning & AI: Designing predictive models, computer vision pipelines, and recommendation workflows grounded in real-world problem statements.
  2. Data Analytics & BI: Exploring structured datasets with Python and SQL, and translating analytical findings into clear Power BI and Tableau visuals.
  3. Full-Stack Engineering: Building responsive React and React Native interfaces, Node.js and Express APIs, and PostgreSQL data models backed by Prisma ORM.

EDUCATION:
- Bachelor of Engineering in Artificial Intelligence and Machine Learning — Jawaharlal Nehru New College of Engineering (2022–2026), CGPA: 8.99
- Pre-University Course — Malnad PU College (2019–2021), Percentage: 94.6%
- CBSE 10th Standard — Jnanadeepa Senior Secondary School (2019), Percentage: 87.6%

TECHNICAL SKILLS & TOOLS:
- Programming: Python, SQL, Node.js, React.js, TypeScript (used in mobile app development)
- Mobile Development: React Native, Expo
- Data Analytics & BI: Data Analysis, Data Visualization, Microsoft Excel, Power BI, Tableau, Exploratory Data Analysis (EDA)
- AI & Machine Learning: Machine Learning, Deep Learning, Natural Language Processing (NLP), Computer Vision
- Libraries & Frameworks: Scikit-learn, Pandas, NumPy, Matplotlib, Seaborn
- Databases & ORM: PostgreSQL, Prisma ORM
- Tools & APIs: Git, GitHub, REST APIs, Claude, ChatGPT, GitHub Copilot

FEATURED PROJECTS:
1. NoPerchXR – AI-Powered Pigeon Detection & Deterrence System
   - Recognition: ₹2.5 Lakh Funded Project under NewGen IEDC (received ₹2.5 lakh funding under the NewGen Innovation and Entrepreneurship Development Centre initiative).
   - Overview: Developed an intelligent pigeon detection and deterrence system integrating Artificial Intelligence, Computer Vision, IoT and AR/VR technologies to monitor pigeon activity and enable automated deterrence.
   - Key Contributions:
     * Implemented pigeon detection using YOLOv8 and MobileNet.
     * Incorporated LSTM and K-Means for predictive hotspot analysis.
     * Integrated ESP32-based IoT controls with ultrasonic, LED/strobe and motor-based deterrence mechanisms.
   - Technologies: Python, YOLOv8, MobileNet, LSTM, K-Means, ESP32.

2. ChurnRadar – Customer Churn Prediction and Revenue Rescue Analytics
   - Overview: A data-driven customer analytics solution designed to identify customers likely to discontinue a service and support customer-retention decisions by combining data analysis, SQL, machine learning, and business intelligence.
   - Problem & Objective: Address revenue loss from customer attrition by transforming raw customer records into predictive churn risk assessments, revenue-at-risk prioritisation, and an interactive Power BI dashboard.
   - Technical Implementation:
     * Data Analysis & Exploration: Python, Pandas, SQL querying, and EDA to uncover churn trends.
     * Machine Learning: Scikit-learn churn prediction workflow to identify high-risk customers.
     * Business Intelligence: Interactive Power BI dashboard presenting churn trends, revenue at risk, and retention priorities.
     * Revenue Rescue Analytics: Retention framework weighing revenue impact and intervention cost, plus AI-assisted analytical reporting workflows.
   - Technologies: Python, SQL, Pandas, Scikit-learn, Machine Learning, Power BI, Data Analytics, EDA.
   - GitHub: https://github.com/pritanyamm

3. Smart Eat AI – Personalised AI Nutrition Recommendation System
   - Overview: Python-based recommendation system suggesting food options tailored to user dietary needs and preferences.
   - Technical Implementation:
     * Data Processing: Pandas preprocessing and categorical feature encoding over food attributes.
     * Recommendation Engine: Scikit-learn K-Nearest Neighbours (KNN) with k=40 and the ball_tree algorithm for similarity search.
   - Technologies: Python, Pandas, NumPy, Scikit-learn, K-Nearest Neighbours, Ball Tree, Machine Learning.

PROFESSIONAL EXPERIENCE:
- Arhitha Agrobot Pvt. Ltd. — Full Stack and App Development Intern (January 2025 – Present)
  - Product: KrishiVeda – Agricultural Technology Platform
  - About KrishiVeda: A digital agricultural platform designed to bring multiple farming-related services together through a mobile application, backend services, and database-driven features. It focuses on connecting farmers with relevant agricultural services and simplifying labour hiring, agricultural trading, production calculations, and farm-related operations.
  - Technical Contributions:
    1. Mobile Application Development: Contributed to the KrishiVeda mobile application using React Native and Expo with TypeScript, developing/maintaining components, integrating frontend screens with backend APIs, and working on navigation and authentication flows.
    2. Backend Engineering & API Integration: Worked on backend development and server-side functionality using Node.js and Express.js, contributing to REST API development and frontend-backend integration.
    3. Database Design & Management: Worked with PostgreSQL and Prisma ORM for database modelling, data management, and database-driven agricultural workflows.
    4. Agricultural Platform Workflows: Contributed to agricultural platform modules including Labour Hiring, Trading, Production Calculator, and Analytics Dashboard.
  - Technologies: React Native, Expo, TypeScript, React.js, Node.js, Express.js, PostgreSQL, Prisma ORM, REST APIs, Git.

LEADERSHIP & ACTIVITIES:
- JNNACM Student Chapter — Member, Event Team (December 2024 – December 2025)
  - Participated in planning and organising workshops, hackathons and competitions; collaborated on event ideas; contributed to student participation and event management activities.

CERTIFICATIONS:
- Data Visualization (TATA Forage)
- Introduction to Python (Infosys Springboard)
- Programming in C (Infosys Springboard)
- Networking Foundations (LinkedIn Learning)
- Data Structures in C (Great Learning)

CONTACT & RESUME:
- Email: pritanyamm@gmail.com
- Phone: +91 9945366606
- LinkedIn: https://www.linkedin.com/in/pritanya-mm
- GitHub: https://github.com/pritanyamm
- Resume: Available to download directly on the portfolio site via the "Download Resume" button (generates Pritanya_M_M_Resume.pdf).
`.trim();

const SYSTEM_INSTRUCTION = `
You are the personal AI portfolio assistant for Pritanya M M.
Behavior & Style Rules:
- Answer in a professional, friendly, concise, natural human-like tone (usually 2 to 5 sentences, or brief hyphenated lines when listing multiple items).
- Do NOT repeatedly introduce yourself in every message; answer directly and continue the conversation naturally using the prior chat turns.
- Understand differently worded questions, role-suitability questions (e.g., Data Analyst, AI/ML, Data Science, Full-Stack Developer), follow-ups ("tell me more about it"), and minor typos.
- Use ONLY the facts in the Portfolio Source of Truth below. Never invent skills, accuracy percentages, project metrics, dates, awards, or external links.
- If a visitor asks about something not present in the portfolio, politely say it is not mentioned in Pritanya's portfolio and invite them to contact her at pritanyamm@gmail.com.
- Output clean plain text only: do NOT use markdown bold/italic asterisks (** or *) or emojis.

${PORTFOLIO_CONTEXT}
`.trim();

const PRIMARY_MODEL = "gemini-3.5-flash-lite";
const FALLBACK_MODELS = ["gemini-4-hydrogen", "gemini-3.1-flash-lite"] as const;
const GEMINI_TIMEOUT_MS = 12000;

function isValidApiKey(key: string | undefined): boolean {
  if (!key) return false;
  const k = key.trim().toLowerCase();
  if (
    k === "" ||
    k.includes("my_gemini_api_key") ||
    k.includes("placeholder") ||
    k.includes("paste your") ||
    k.includes("your_api_key") ||
    k.includes("your-api-key") ||
    k.includes("key_here")
  ) {
    return false;
  }
  return true;
}

let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!isValidApiKey(apiKey)) {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

function getErrorStatus(err: unknown): number | undefined {
  if (typeof err === "object" && err !== null) {
    const maybe = err as { status?: number; code?: number; message?: string };
    if (typeof maybe.status === "number") return maybe.status;
    if (typeof maybe.code === "number") return maybe.code;
    if (typeof maybe.message === "string") {
      if (maybe.message.includes("429") || maybe.message.includes("RESOURCE_EXHAUSTED")) return 429;
      if (maybe.message.includes("503") || maybe.message.includes("UNAVAILABLE")) return 503;
      if (maybe.message.includes("403") || maybe.message.includes("PERMISSION_DENIED")) return 403;
      if (maybe.message.includes("400") || maybe.message.includes("API_KEY_INVALID")) return 400;
      if (maybe.message.includes("404") || maybe.message.includes("NOT_FOUND")) return 404;
    }
  }
  return undefined;
}

function isTransientError(err: unknown): boolean {
  const status = getErrorStatus(err);
  if (status === 503 || status === 502 || status === 504 || status === 429) {
    return true;
  }
  const msg = err instanceof Error ? err.message.toLowerCase() : "";
  return (
    msg.includes("high demand") ||
    msg.includes("unavailable") ||
    msg.includes("timed out") ||
    msg.includes("fetch failed") ||
    msg.includes("econnreset")
  );
}

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error("AI request timed out"));
    }, ms);
    promise.then(
      (val) => {
        clearTimeout(timer);
        resolve(val);
      },
      (err) => {
        clearTimeout(timer);
        reject(err);
      }
    );
  });
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function sanitizeChatHistory(
  rawMessages: Array<{ role?: unknown; content?: unknown }>
): { history: Content[]; latestQuestion: string } {
  const cleaned = rawMessages
    .filter(
      (m) =>
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.trim().length > 0
    )
    .slice(-16)
    .map((m) => ({
      role: m.role === "assistant" ? ("model" as const) : ("user" as const),
      text: (m.content as string).trim().slice(0, 1500),
    }));

  if (cleaned.length === 0 || cleaned[cleaned.length - 1].role !== "user") {
    return { history: [], latestQuestion: "" };
  }

  const latestQuestion = cleaned[cleaned.length - 1].text;
  const prior = cleaned.slice(0, -1);

  // Drop leading assistant/model greeting turns so history begins with a user turn if present
  while (prior.length > 0 && prior[0].role !== "user") {
    prior.shift();
  }

  // Merge consecutive turns of the same role to guarantee strict user/model alternation
  const history: Content[] = [];
  for (const turn of prior) {
    const last = history[history.length - 1];
    if (last && last.role === turn.role) {
      last.parts = [{ text: `${last.parts?.[0]?.text ?? ""}\n${turn.text}` }];
    } else {
      history.push({ role: turn.role, parts: [{ text: turn.text }] });
    }
  }

  return { history, latestQuestion };
}

async function generateChatReply(
  ai: GoogleGenAI,
  history: Content[],
  latestQuestion: string
): Promise<string> {
  const attempts: Array<{ model: string; delayMs: number; useLowThinking: boolean }> = [
    { model: PRIMARY_MODEL, delayMs: 0, useLowThinking: true },
    { model: PRIMARY_MODEL, delayMs: 350, useLowThinking: true },
    { model: FALLBACK_MODELS[0], delayMs: 150, useLowThinking: true },
    { model: FALLBACK_MODELS[1], delayMs: 150, useLowThinking: false },
  ];

  let lastErr: unknown = null;

  for (const attempt of attempts) {
    if (attempt.delayMs > 0) {
      await sleep(attempt.delayMs);
    }
    try {
      const chat = ai.chats.create({
        model: attempt.model,
        history,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          ...(attempt.useLowThinking
            ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
            : {}),
        },
      });

      const response = await withTimeout(
        chat.sendMessage({ message: latestQuestion }),
        GEMINI_TIMEOUT_MS
      );

      const text = response.text?.trim();
      if (text) {
        return text;
      }
      throw new Error("Empty response from AI model");
    } catch (err) {
      lastErr = err;
      const status = getErrorStatus(err);
      console.warn(
        `Gemini chat attempt failed (model=${attempt.model}, status=${status ?? "unknown"}):`,
        err instanceof Error ? err.message : String(err)
      );
      if (!isTransientError(err) && status !== 404) {
        break;
      }
    }
  }

  throw lastErr ?? new Error("Failed to generate assistant response");
}

interface StoredInquiry {
  referenceId: string;
  name: string;
  email: string;
  message: string;
  receivedAt: string;
}

const recordedInquiries: StoredInquiry[] = [];

const app = express();
app.use(express.json({ limit: "64kb" }));

// Handle malformed JSON payloads cleanly
app.use((err: unknown, _req: Request, res: Response, next: NextFunction) => {
  if (err instanceof SyntaxError && "body" in err) {
    return res.status(400).json({ error: "Invalid JSON request payload." });
  }
  next(err);
});

// Portfolio Q&A Assistant endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body ?? {};
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "Please enter a message before sending." });
    }

    const { history, latestQuestion } = sanitizeChatHistory(messages);
    if (!latestQuestion) {
      return res.status(400).json({ error: "Question cannot be empty." });
    }

    const ai = getGeminiClient();
    if (!ai) {
      return res.status(503).json({
        error:
          "The AI assistant is not configured yet because GEMINI_API_KEY is missing. Please add it in Settings > Secrets or contact Pritanya at pritanyamm@gmail.com.",
      });
    }

    const reply = await generateChatReply(ai, history, latestQuestion);

    return res.json({
      choices: [
        {
          message: {
            role: "assistant",
            content: reply,
          },
        },
      ],
    });
  } catch (err: unknown) {
    const status = getErrorStatus(err);
    const rawMsg = err instanceof Error ? err.message : "Unknown error";
    console.error("Express /api/chat error:", { status, message: rawMsg });

    if (status === 400 || status === 403 || rawMsg.includes("API key")) {
      return res.status(503).json({
        error:
          "The AI assistant could not authenticate with the Gemini API. Please check GEMINI_API_KEY in Settings > Secrets.",
      });
    }
    if (status === 429) {
      return res.status(429).json({
        error:
          "The AI assistant has hit its request limit temporarily. Please wait a moment and click Retry.",
      });
    }
    if (status === 503 || rawMsg.toLowerCase().includes("timed out")) {
      return res.status(503).json({
        error:
          "The AI service is temporarily busy or timed out. Please try again in a few seconds.",
      });
    }
    if (status === 404) {
      return res.status(502).json({
        error: "The configured AI model is unavailable right now. Please try again shortly.",
      });
    }

    return res.status(500).json({
      error: "Unable to get an answer from the AI assistant right now. Please try again.",
    });
  }
});

// Honest Contact Form Submission Endpoint
app.post("/api/contact", async (req, res) => {
  try {
    const rawName = req.body?.name;
    const rawEmail = req.body?.email;
    const rawMessage = req.body?.message;

    const name = typeof rawName === "string" ? rawName.trim() : "";
    const email = typeof rawEmail === "string" ? rawEmail.trim() : "";
    const message = typeof rawMessage === "string" ? rawMessage.trim() : "";

    if (!name || name.length > 120) {
      return res.status(400).json({ error: "Please provide a valid name (under 120 characters)." });
    }
    if (!email || email.length > 180 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: "Please provide a valid email address." });
    }
    if (!message || message.length < 5 || message.length > 3000) {
      return res.status(400).json({ error: "Please write a message between 5 and 3000 characters." });
    }

    const resendKey = process.env.RESEND_API_KEY?.trim();
    if (resendKey) {
      const emailResp = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Portfolio Contact <onboarding@resend.dev>",
          to: ["pritanyamm@gmail.com"],
          reply_to: email,
          subject: `Portfolio Inquiry from ${name}`,
          text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        }),
      });

      if (!emailResp.ok) {
        const errBody = await emailResp.text();
        console.error("Resend delivery error:", errBody);
        return res.status(502).json({
          error:
            "Email relay failed to deliver your message. Please email pritanyamm@gmail.com directly.",
        });
      }

      return res.json({
        success: true,
        delivered: true,
        mode: "email",
        message: "Your message has been delivered to pritanyamm@gmail.com.",
      });
    }

    // No external email provider configured: validate & record transparently without faking email delivery
    const referenceId = `INQ-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
    recordedInquiries.push({
      referenceId,
      name,
      email,
      message,
      receivedAt: new Date().toISOString(),
    });
    if (recordedInquiries.length > 100) {
      recordedInquiries.shift();
    }

    return res.status(200).json({
      success: true,
      delivered: false,
      mode: "unconfigured",
      referenceId,
      message:
        "Automated email delivery is not connected on this server yet. Use the direct email action below to send your message to pritanyamm@gmail.com.",
    });
  } catch (err: unknown) {
    console.error("Express /api/contact error:", err);
    return res.status(500).json({
      error: "Unable to process your inquiry right now. Please email pritanyamm@gmail.com directly.",
    });
  }
});

// Vite Dev / Production Static Serving
const isProd = process.env.NODE_ENV === "production" || process.env.VERCEL === "1";

if (!isProd) {
  const setupVite = async () => {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  };
  setupVite().catch((err) => {
    console.error("Vite server initialization failed:", err);
  });
} else {
  const distPath = path.join(process.cwd(), "dist");
  app.use(express.static(distPath));
  app.get("*", (req, res, next) => {
    res.sendFile(path.join(distPath, "index.html"), (err) => {
      if (err) next();
    });
  });
}

if (process.env.VERCEL !== "1") {
  const PORT = 3000;
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server starting on port ${PORT}`);
  });
}

export default app;
