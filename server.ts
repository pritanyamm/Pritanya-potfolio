/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import crypto from "crypto";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

if (process.env.NODE_ENV !== "production") {
  dotenv.config();
}

const KB = [
  {
    tags: ["who", "pritanya", "about", "introduce", "person", "background", "graduate", "developer"],
    content:
      "Pritanya M M is a final-year Artificial Intelligence and Machine Learning engineering graduate (B.E. at Jawaharlal Nehru New College of Engineering, 2022–2026, CGPA 8.99) focused on AI, Data Science, Data Analytics, and Full-Stack Development.",
  },
  {
    tags: ["education", "college", "school", "cgpa", "percentage", "marks", "jnnce", "malnad", "jnanadeepa"],
    content:
      "Education: B.E. in Artificial Intelligence and Machine Learning at Jawaharlal Nehru New College of Engineering (2022–2026, CGPA: 8.99); Pre-University Course at Malnad PU College (2019–2021, 94.6%); CBSE 10th Standard at Jnanadeepa Senior Secondary School (2019, 87.6%).",
  },
  {
    tags: ["churnradar", "churn", "revenue", "power bi", "analytics", "project", "sql", "eda"],
    content:
      "ChurnRadar – Customer Churn Prediction and Revenue Rescue Analytics: Built a data-driven churn prediction solution using Python, Pandas, SQL, and Scikit-learn, paired with an interactive Power BI dashboard, revenue-at-risk analysis, retention strategy prioritisation, and AI-assisted analytical reporting.",
  },
  {
    tags: ["noperchxr", "pigeon", "yolo", "yolov8", "mobilenet", "iot", "esp32", "ar", "vr", "unity", "vuforia", "lstm", "kmeans", "iedc", "funded", "project"],
    content:
      "NoPerchXR – AI-Powered Pigeon Detection & Deterrence System (₹2.5 Lakh Funded Project under NewGen IEDC): Integrates Artificial Intelligence, Computer Vision (YOLOv8, MobileNet), LSTM and K-Means predictive hotspot analysis, ESP32-based IoT ultrasonic/LED strobe/motor deterrence controls, and Unity/Vuforia AR/VR visualisation.",
  },
  {
    tags: ["smart eat", "smarteat", "nutrition", "food", "knn", "ball_tree", "recommendation", "project"],
    content:
      "Smart Eat AI – Personalised AI Nutrition Recommendation System: Python-based food recommendation system using Pandas data preprocessing, categorical feature encoding, and Scikit-learn K-Nearest Neighbours (k=40, ball_tree) to recommend meals based on users' dietary requirements and preferences.",
  },
  {
    tags: ["experience", "internship", "arhitha", "agrobot", "krishiveda", "react native", "expo", "typescript", "full stack", "prisma", "postgresql", "react", "node", "express", "labour", "trading", "calculator"],
    content:
      "Experience: Full Stack and App Development Intern at Arhitha Agrobot Pvt. Ltd. (January 2025 – Present), working on KrishiVeda (Agricultural Technology Platform) across React Native, Expo, TypeScript, React.js, Node.js, Express.js, PostgreSQL, Prisma ORM, and REST APIs, supporting workflows including Labour Hiring, Trading, Production Calculator, and Analytics Dashboard.",
  },
  {
    tags: ["leadership", "jnnacm", "acm", "event", "chapter", "activities"],
    content:
      "Leadership & Activities: Member – Event Team at JNNACM Student Chapter (December 2024 – December 2025), planning and organising workshops, hackathons, and competitions.",
  },
  {
    tags: ["skills", "tech", "stack", "python", "sql", "power bi", "tableau", "ml", "dl", "nlp", "computer vision"],
    content:
      "Skills: Programming (Python, SQL, Node.js, React.js); Data Analytics (Data Analysis, Data Visualization, Microsoft Excel, Power BI, Tableau, EDA); AI & ML (Machine Learning, Deep Learning, NLP, Computer Vision); Libraries (Scikit-learn, Pandas, NumPy, Matplotlib, Seaborn); Tools (Git, GitHub, Claude, ChatGPT, GitHub Copilot); Databases (PostgreSQL, Prisma ORM).",
  },
  {
    tags: ["certifications", "certificate", "tata", "forage", "infosys", "linkedin", "great learning"],
    content:
      "Certifications: Data Visualization (TATA Forage), Introduction to Python (Infosys Springboard), Programming in C (Infosys Springboard), Networking Foundations (LinkedIn Learning), and Data Structures in C (Great Learning).",
  },
  {
    tags: ["contact", "email", "phone", "linkedin", "github", "reach", "connect", "hire"],
    content:
      "Contact Pritanya M M: Email pritanyamm@gmail.com, Phone +91 9945366606, LinkedIn www.linkedin.com/in/pritanya-mm, GitHub github.com/pritanyamm.",
  },
];

function retrieve(query: string, topK: number = 4): string[] {
  const q = query.toLowerCase();
  const words = q.split(/\s+/).filter((w) => w.length > 2);
  const scored = KB.map((chunk) => {
    let score = 0;
    chunk.tags.forEach((tag) => {
      if (q.includes(tag)) score += 3;
    });
    words.forEach((w) => {
      chunk.tags.forEach((tag) => {
        if (tag.includes(w) || w.includes(tag)) score += 1;
      });
      if (w.length > 3 && chunk.content.toLowerCase().includes(w)) {
        score += 2;
      }
    });
    return { chunk, score };
  });

  const results = scored
    .sort((a, b) => b.score - a.score)
    .slice(0, topK)
    .filter((x) => x.score > 0);

  if (results.length === 0) {
    return [KB[0].content, KB[7].content, KB[9].content];
  }
  return results.map((x) => x.chunk.content);
}

function buildPrompt(query: string): string {
  const chunks = retrieve(query, 4);
  const context = "\n=== PORTFOLIO CONTEXT ===\n" + chunks.join("\n\n");
  return (
    "You are the AI portfolio assistant for Pritanya M M.\n" +
    "Rules:\n" +
    "- Answer concisely in 2-4 clear, natural sentences.\n" +
    "- Do NOT use markdown asterisks, emojis, or fabricated metrics.\n" +
    "- Use ONLY the provided context below. Never invent accuracy scores, user counts, or links.\n" +
    "- If asked something outside Pritanya M M's portfolio, politely suggest emailing pritanyamm@gmail.com.\n" +
    context
  );
}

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
  const apiKey = process.env.GEMINI_API_KEY;
  if (!isValidApiKey(apiKey)) {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: apiKey!,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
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

// Portfolio Q&A Assistant endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body ?? {};
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "Missing messages array" });
    }

    const lastMessage = messages[messages.length - 1];
    const question =
      typeof lastMessage?.content === "string"
        ? lastMessage.content.trim().slice(0, 1000)
        : "";

    if (!question) {
      return res.status(400).json({ error: "Question cannot be empty" });
    }

    const ai = getGeminiClient();
    if (!ai) {
      return res.status(503).json({
        error:
          "The AI assistant is currently unavailable because GEMINI_API_KEY is not configured. Please use the Contact section or email pritanyamm@gmail.com directly.",
      });
    }

    const sysInstruction = buildPrompt(question);
    const response = await ai.models.generateContent({
      model: "gemini-4-hydrogen",
      contents: question,
      config: {
        systemInstruction: sysInstruction,
      },
    });

    const reply =
      response.text?.trim() ||
      "Please check the Projects or Experience sections above, or reach Pritanya M M at pritanyamm@gmail.com.";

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
    const msg = err instanceof Error ? err.message : "Failed to generate assistant response";
    console.error("Express /api/chat error:", err);
    return res.status(500).json({ error: msg });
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
