// server/utils/anthropicClient.js
// Helper for interacting with the Anthropic Claude API.
// It reads the ANTHROPIC_API_KEY and ANTHROPIC_MODEL from process.env.
// Exported function `getMatchScore` accepts plain‑text resume and job description
// and returns the model's response (you can adapt the prompt to your needs).

import { Anthropic } from "@anthropic-ai/sdk";

// Initialise the client once using the env variables.
const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

/**
 * Generate a matching score/summary between a resume and a job description.
 * @param {string} resumeText - Plain‑text extracted from the candidate's resume.
 * @param {string} jobDesc - Plain‑text job description.
 * @returns {Promise<string>} - The raw response from Claude.
 */
export async function getMatchScore(resumeText, jobDesc) {
  if (!process.env.ANTHROPIC_API_KEY) {
    throw new Error("Anthropic API key is not set in environment variables.");
  }

  // Simple prompt – you can customize it further.
  const prompt = `You are an AI hiring assistant. Given the following RESUME and JOB DESCRIPTION, evaluate how well the candidate matches the role. Provide a concise match score (0‑100) and a short justification (max 2 sentences).\n\n--- RESUME ---\n${resumeText}\n\n--- JOB DESCRIPTION ---\n${jobDesc}\n\nRespond in JSON format: { "score": number, "justification": string }`;

  const response = await client.messages.create({
    model: process.env.ANTHROPIC_MODEL || "claude-3-haiku-20240307",
    max_tokens: 512,
    temperature: 0,
    messages: [{ role: "user", content: prompt }],
  });

  // The SDK returns an object with .content array; we extract the text.
  const content = response.content?.[0]?.text?.trim();
  return content || "";
}

export default client;
