

import { GoogleGenAI, Type } from "@google/genai";
import type { Task, LeaderboardUser, User, WithdrawalRequest } from '../types.ts';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

// Helper to parse JSON from Gemini's response
const parseJsonResponse = <T,>(text: string | undefined, fallback: T): T => {
  if (!text) return fallback;
  try {
    const cleanedText = text.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(cleanedText);
  } catch (error) {
    console.error("Failed to parse JSON:", error);
    console.error("Original text:", text);
    return fallback;
  }
};

export const fetchTasks = async (): Promise<Task[]> => {
  const prompt = `
    Generate a list of 5 diverse tasks for the "RkEarnKing" earning app.
    Each task must be a JSON object with:
    - id: A unique string identifier.
    - title: A catchy title.
    - description: A short, clear description.
    - rewardCoins: An integer between 50 and 500.
    - link: A placeholder URL (e.g., "https://yourapp.com/task/1").
    - taskType: One of 'video', 'offer', or 'other'.
    - status: Set this to 'active' for all tasks.
    
    Return the entire list as a JSON array.
  `;
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
    config: {
        responseMimeType: "application/json",
        responseSchema: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    id: { type: Type.STRING },
                    title: { type: Type.STRING },
                    description: { type: Type.STRING },
                    rewardCoins: { type: Type.INTEGER },
                    link: { type: Type.STRING },
                    taskType: { type: Type.STRING },
                    status: { type: Type.STRING },
                }
            }
        }
    }
  });
  return parseJsonResponse<Task[]>(response.text, []);
};

export const fetchLeaderboard = async (): Promise<LeaderboardUser[]> => {
  const prompt = `
    Generate a leaderboard of the top 10 users for the "RkEarnKing" app.
    Each user must be a JSON object with:
    - rank: The user's rank (1 to 10).
    - name: A realistic but fictional user name.
    - totalEarned: A high integer score, decreasing with rank (e.g., 50000 down to 10000).
    - avatar: A placeholder image URL from picsum.photos (e.g., "https://picsum.photos/seed/{random}/40").
    
    Return the entire list as a JSON array, sorted by rank.
  `;
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
    config: {
        responseMimeType: 'application/json',
        responseSchema: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    rank: { type: Type.INTEGER },
                    name: { type: Type.STRING },
                    totalEarned: { type: Type.INTEGER },
                    avatar: { type: Type.STRING },
                }
            }
        }
    }
  });
  return parseJsonResponse<LeaderboardUser[]>(response.text, []);
};

export const fetchWithdrawalRequests = async (): Promise<WithdrawalRequest[]> => {
  const prompt = `
  Simulate fetching a list of 5 pending withdrawal requests for the admin panel of "RkEarnKing".
  Each request must be a JSON object with:
  - id: A unique string identifier.
  - userId: A unique user ID string.
  - userName: A realistic but fictional user name.
  - upiId: A fictional UPI ID (e.g., "user@bank").
  - amount: The number of coins to withdraw (e.g., between 1200 and 10000).
  - status: Should be 'pending' for all.
  - requestedAt: A recent ISO date string.
  
  Return the list as a JSON array.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
    config: {
        responseMimeType: 'application/json',
        responseSchema: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    id: { type: Type.STRING },
                    userId: { type: Type.STRING },
                    userName: { type: Type.STRING },
                    upiId: { type: Type.STRING },
                    amount: { type: Type.INTEGER },
                    status: { type: Type.STRING },
                    requestedAt: { type: Type.STRING },
                }
            }
        }
    },
  });
  return parseJsonResponse<WithdrawalRequest[]>(response.text, []);
};