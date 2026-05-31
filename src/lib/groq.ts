import { getGroqApiKey } from "./storage";
import { Module, GrammarCorrection, ChatMessage } from "@/types";

// Standard Groq API completions URL
const COMPLETIONS_URL = "https://api.groq.com/openai/v1/chat/completions";

// Reusable fetch assistant using the local API key
async function fetchGroq(messages: { role: string; content: string }[], jsonMode = false, model = "llama-3.3-70b-versatile") {
  const apiKey = getGroqApiKey();
  if (!apiKey) {
    throw new Error("Groq API Key is missing. Please configure it in Settings first.");
  }

  const response = await fetch(COMPLETIONS_URL, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      messages,
      response_format: jsonMode ? { type: "json_object" } : undefined,
      temperature: 0.7,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData?.error?.message || `Groq API Error: HTTP ${response.status}`);
  }

  return response.json();
}

/**
 * Dynamically compiles an entire CEFR-aligned learning module complete with reading text, vocabulary, and quizzes
 */
export async function generateCustomModule(topic: string, level: string): Promise<Module> {
  const systemPrompt = `You are LexiFlow's master English curriculum architect.
Your task is to generate a premium CEFR-aligned learning module on the user's requested topic.
The CEFR level requested is: ${level}.
The topic is: "${topic}".

You MUST return a JSON object that adheres strictly to this TypeScript schema:
{
  "title": "A short, engaging title for the module",
  "description": "A compelling description summarizing what skills will be learned",
  "cefrLevel": "${level}",
  "lessons": [
    {
      "id": "lesson-id-1",
      "title": "Engaging Lesson Title (e.g., Active Vocabulary or Key Grammar)",
      "duration": "8 mins",
      "xpReward": 80,
      "readingText": "An educational reading text of about 80-120 words custom-written specifically to target the ${level} grammar and vocabulary about the topic. Make it sound premium, professional and practical.",
      "vocabulary": [
        { "word": "word1", "definition": "clear definition of word1", "example": "sentence using word1 in context" },
        { "word": "word2", "definition": "clear definition of word2", "example": "sentence using word2 in context" },
        { "word": "word3", "definition": "clear definition of word3", "example": "sentence using word3 in context" }
      ],
      "quiz": {
        "question": "A multiple-choice question testing reading comprehension or grammar from the reading text",
        "options": ["Option A", "Option B", "Option C", "Option D"],
        "answerIndex": 0, // 0-indexed number pointing to the correct option
        "explanation": "Detailed, friendly explanation of why this option is correct and others are not"
      }
    },
    {
      "id": "lesson-id-2",
      "title": "Practical Application (e.g., Contextual Situations or Dialogue)",
      "duration": "10 mins",
      "xpReward": 90,
      "readingText": "Another educational text of 80-120 words providing a dialogue, business scenario, or narrative displaying practical expressions.",
      "vocabulary": [
        { "word": "word4", "definition": "clear definition of word4", "example": "sentence using word4 in context" },
        { "word": "word5", "definition": "clear definition of word5", "example": "sentence using word5 in context" }
      ],
      "quiz": {
        "question": "A question testing the usage of key expressions in this second text",
        "options": ["Option A", "Option B", "Option C", "Option D"],
        "answerIndex": 1,
        "explanation": "Detailed explanation of the correct choice."
      }
    }
  ]
}

CRITICAL RULES:
1. Adhere strictly to the ${level} CEFR standard (A1: elementary, C2: near-native).
2. Return ONLY the valid JSON object inside JSON mode. Do not include markdown code block styling or text wrappers outside of the JSON.
3. Make lesson IDs unique. Generate random 7-character string suffixes.`;

  const messages = [
    { role: "system", content: systemPrompt },
    { role: "user", content: `Generate a custom course for level ${level} about: ${topic}` },
  ];

  const data = await fetchGroq(messages, true);
  const result: Module = JSON.parse(data.choices[0].message.content);
  
  // Ensure fields are properly mapped and isCustom is enabled
  return {
    ...result,
    id: `custom-mod-${Math.random().toString(36).substring(2, 9)}`,
    isCustom: true,
    lessons: result.lessons.map((les, idx) => ({
      ...les,
      id: `custom-les-${Math.random().toString(36).substring(2, 9)}-${idx}`,
    })),
  };
}

/**
 * Performs dynamic grammar correction and explanation on the user's latest message.
 */
export async function analyzeUserGrammar(
  messageContent: string,
  context?: string
): Promise<GrammarCorrection> {
  const systemPrompt = `You are the LexiFlow AI Grammar & Accent Analyst.
The user is learning English. Analyze their latest input for grammatical correctness, natural phrasing, spelling, and style.
Provide your response strictly as a JSON object with the following fields:
{
  "hasError": true/false (true if there are grammar errors, awkward phrasing, or spelling mistakes),
  "original": "The user's original message",
  "corrected": "A natural, grammatically correct and polished version. If there are no errors, repeat original",
  "explanation": "Friendly, encouraging explanation of the mistake, what was corrected, or tips for phrasing it more professionally/naturally. Explain in Indonesian (Indonesian Language) to help them learn.",
  "translation": "Indonesian translation of the user's original or corrected message"
}

Context for this conversation: ${context || "General English speaking practice."}
Return ONLY valid JSON.`;

  const messages = [
    { role: "system", content: systemPrompt },
    { role: "user", content: `Analyze this sentence: "${messageContent}"` },
  ];

  const data = await fetchGroq(messages, true, "llama-3.1-8b-instant"); // Use faster 8b for ultra-snappy live feedback!
  return JSON.parse(data.choices[0].message.content);
}

/**
 * Standard complete-based chatbot interaction for roleplay.
 */
export async function getRoleplayResponse(
  sessionMessages: ChatMessage[],
  roleplayContext: string
): Promise<string> {
  const systemPrompt = `You are a premium English roleplay conversation partner.
Scenario Context: ${roleplayContext}

Your goals:
1. Act as the character in the scenario (e.g. hotel receptionist, store cashier, interviewer).
2. Keep your response relatively brief (1-3 sentences) to maintain conversational flow.
3. Keep the level professional, engaging, and aligned with standard English speech.
4. DO NOT correct the user's grammar in your speaking text. The side panel handles corrections. Just speak naturally as the character.`;

  const apiMessages = [
    { role: "system", content: systemPrompt },
    ...sessionMessages.map((m) => ({
      role: m.role,
      content: m.content,
    })),
  ];

  const data = await fetchGroq(apiMessages, false);
  return data.choices[0].message.content.trim();
}
