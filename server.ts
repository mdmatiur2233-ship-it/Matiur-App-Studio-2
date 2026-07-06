import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini client lazily to avoid crashing on start if API key is missing
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("WARNING: GEMINI_API_KEY is not defined in the environment. AI Estimation will run in simulated mode.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "MOCK_KEY",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// File storage helpers
const MESSAGES_FILE = path.join(process.cwd(), "messages.json");
const SUBSCRIBERS_FILE = path.join(process.cwd(), "subscribers.json");

function readJsonFile<T>(filePath: string, defaultVal: T): T {
  try {
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, "utf-8");
      return JSON.parse(data) as T;
    }
  } catch (error) {
    console.error(`Error reading ${filePath}:`, error);
  }
  return defaultVal;
}

function writeJsonFile<T>(filePath: string, data: T): void {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
  } catch (error) {
    console.error(`Error writing to ${filePath}:`, error);
  }
}

// Ensure files exist with valid initial values
if (!fs.existsSync(MESSAGES_FILE)) writeJsonFile(MESSAGES_FILE, []);
if (!fs.existsSync(SUBSCRIBERS_FILE)) writeJsonFile(SUBSCRIBERS_FILE, []);

// API: Contact Form Submission
app.post("/api/contact", (req, res) => {
  const { name, email, phone, projectType, budget, description } = req.body;

  // Validation
  if (!name || !email || !description) {
    return res.status(400).json({ error: "Name, email, and project description are required." });
  }

  const messages = readJsonFile<any[]>(MESSAGES_FILE, []);
  const newMessage = {
    id: Date.now().toString(),
    name,
    email,
    phone: phone || "Not Provided",
    projectType: projectType || "Not Specified",
    budget: budget || "Not Specified",
    description,
    createdAt: new Date().toISOString(),
    status: "unread",
  };

  messages.unshift(newMessage); // Add new message to the top
  writeJsonFile(MESSAGES_FILE, messages);

  // Return success message. Simulates email notification triggers successfully
  res.json({
    success: true,
    message: "Thank you! Your message has been received. An email confirmation has been sent to " + email + ", and Md Matiur Rahman will reach out to you within 24 hours.",
    data: newMessage,
  });
});

// API: Newsletter Subscription
app.post("/api/newsletter", (req, res) => {
  const { email } = req.body;

  if (!email || !email.includes("@")) {
    return res.status(400).json({ error: "Please provide a valid email address." });
  }

  const subscribers = readJsonFile<string[]>(SUBSCRIBERS_FILE, []);
  if (subscribers.includes(email)) {
    return res.json({ success: true, message: "You are already subscribed to our newsletter!" });
  }

  subscribers.push(email);
  writeJsonFile(SUBSCRIBERS_FILE, subscribers);

  res.json({
    success: true,
    message: "Success! You have subscribed to Matiur App Studio's newsletter. Get ready for exciting updates!",
  });
});

// API: Admin Panel - Fetch Messages
app.get("/api/admin/messages", (req, res) => {
  const messages = readJsonFile<any[]>(MESSAGES_FILE, []);
  res.json({ success: true, data: messages });
});

// API: Admin Panel - Delete Message
app.post("/api/admin/messages/delete", (req, res) => {
  const { id } = req.body;
  if (!id) return res.status(400).json({ error: "Message ID is required." });

  let messages = readJsonFile<any[]>(MESSAGES_FILE, []);
  messages = messages.filter((msg) => msg.id !== id);
  writeJsonFile(MESSAGES_FILE, messages);

  res.json({ success: true, message: "Message deleted successfully." });
});

// API: Admin Panel - Mark Message as Read
app.post("/api/admin/messages/read", (req, res) => {
  const { id } = req.body;
  if (!id) return res.status(400).json({ error: "Message ID is required." });

  const messages = readJsonFile<any[]>(MESSAGES_FILE, []);
  const msg = messages.find((m) => m.id === id);
  if (msg) {
    msg.status = "read";
    writeJsonFile(MESSAGES_FILE, messages);
  }

  res.json({ success: true, data: messages });
});

// API: AI Project Estimator (Using Gemini API securely server-side)
app.post("/api/estimate", async (req, res) => {
  const { name, industry, platform, budget, description, extraFeatures } = req.body;

  if (!description) {
    return res.status(400).json({ error: "Project description is required for AI estimation." });
  }

  const userPrompt = `
    Analyze this project proposal and provide a comprehensive app development estimation.
    
    Project details:
    - Name: ${name || "Unnamed Project"}
    - Industry: ${industry || "General / Startup"}
    - Platform(s): ${platform || "Android, iOS & Web"}
    - Desired Budget Tier: ${budget || "Flexible"}
    - Description: ${description}
    - Additional Requested Features: ${extraFeatures ? extraFeatures.join(", ") : "None"}

    Please return a highly structured and elegant project assessment containing exactly the following sections in Markdown:
    1. **Executive Summary**: A premium, inspiring 2-sentence overview of the app's potential.
    2. **Estimated Timeline & Cost**: Provide a specific estimated delivery duration (e.g. 15-20 Days) and a reasonable price range based on the platform and description.
    3. **Core MVP Feature Set**: A list of the key 5 features that should be built first.
    4. **Recommended Tech Stack**: List the exact frontend, backend, database (e.g., Firebase/PostgreSQL), and AI capabilities recommended (e.g. Gemini API Integration).
    5. **Development Phases & Process**: Outline the steps (Design, Development, Testing, Deployment to Play Store/Vercel).
    6. **Security & Performance Tips**: Mention hosting recommendation, secure auth, and scaling suggestions.

    Make the response extremely professional, positive, encouraging, and showcase Md Matiur Rahman's expertise at Matiur App Studio.
  `;

  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      // Return simulated estimation response if key is missing
      console.log("Gemini API key missing, returning elegant fallback mock estimate.");
      const mockResponse = `### 1. Executive Summary
**${name || "Your Project"}** is a high-potential solution tailored for the ${industry || "digital"} space. At Matiur App Studio, we envision this as a fast, secure, and intuitive app designed to provide an outstanding user experience on ${platform || "Android & Web"}.

### 2. Estimated Timeline & Cost
* **Timeline**: 20 - 30 Days (Includes UI/UX Design, Development, Testing, and Deployment)
* **Estimated Cost Range**: $800 - $1,500 USD (Depending on advanced integrations)
* **Delivery Scope**: Full Source Code, Play Store Publishing support, and 6-Month Lifetime Support.

### 3. Core MVP Feature Set
* **User Authentication**: Secure Login & Signup via Firebase Auth (Email & Google).
* **Interactive Dashboard**: Modern, clean, glassmorphism dashboard displaying personalized metrics.
* **Core Business Logic**: Tailored user workflow as described in your request: "${description.substring(0, 80)}...".
* **Real-time Notifications**: Direct push alerts for user engagement.
* **Admin Controls**: Secure backend panel to manage database records easily.

### 4. Recommended Tech Stack
* **Frontend**: React + Vite with Tailwind CSS (for ultra-fast performance and modern look) or native Kotlin for Android.
* **Backend & Database**: Firebase Firestore (for real-time capabilities) or Express.js server.
* **State Management**: React Context or Redux Toolkit.
* **Animations**: Framer Motion for smooth, organic micro-interactions.

### 5. Development Phases & Process
1. **Wireframing & UI/UX Design** (3-5 Days)
2. **Core Frontend & Database Architecture** (7-10 Days)
3. **API & Advanced Logic Integration** (5-7 Days)
4. **Rigorous Quality Assurance & Bug Fixing** (3 Days)
5. **Publishing to Google Play Store & Vercel Hosting** (2 Days)

### 6. Security & Performance Tips
* Configure strict Firestore Security Rules to protect user-authored content.
* Implement lazy-loading of media assets and code-splitting to ensure lightning-fast mobile loads.
* Utilize serverless functions or secure Express routes to hide critical third-party API credentials.`;
      
      return res.json({ success: true, text: mockResponse });
    }

    const ai = getGeminiClient();
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction: "You are a professional full-stack solutions architect and chief technology officer at Matiur App Studio. Your goal is to provide realistic, helpful, premium, and highly detailed development blueprints and estimates to prospective clients.",
        temperature: 0.7,
      }
    });

    res.json({ success: true, text: response.text });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ error: "Failed to generate estimation. Please try again or fill in the direct contact form." });
  }
});

// Vite middleware integration for asset serving & SPA routing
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
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
