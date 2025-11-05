
import { GoogleGenAI } from "@google/genai";
import { Task, TaskStatus } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function getMotivationalInsight(tasks: Task[]): Promise<string> {
  const activeTasks = tasks.filter(task => task.status !== TaskStatus.Completed);

  if (activeTasks.length === 0) {
    return "All tasks are done! Amazing work.";
  }

  const taskSummary = activeTasks
    .map(task => `- "${task.title}" is due ${task.deadline.toLocaleString()}`)
    .join('\n');

  const prompt = `
    I have the following tasks on my deadline dashboard:
    ${taskSummary}

    Based on these tasks, give me a short, single-paragraph, encouraging, and actionable productivity tip to help me stay on track. 
    Be positive, friendly, and motivational. Do not use markdown or lists. Keep it under 50 words.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get insight from Gemini.");
  }
}
