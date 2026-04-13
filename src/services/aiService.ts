import axios from "axios";
import Constants from "expo-constants";

const API_KEY = Constants.expoConfig?.extra?.OPENROUTER_API_KEY;

let chatHistory: any[] = [];

// Small delay function
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const sendMessageToAI = async (message: string): Promise<string> => {
  try {
    // Add user message
    chatHistory.push({
      role: "user",
      content: message,
    });

    let response;

    // Retry logic (handles rate limit)
    for (let i = 0; i < 3; i++) {
      try {
        response = await axios.post(
          "https://openrouter.ai/api/v1/chat/completions",
          {
            // ✅ BEST MODEL
            model: "openrouter/auto",

            messages: chatHistory,
          },
          {
            headers: {
              Authorization: `Bearer ${API_KEY}`,

              "Content-Type": "application/json",

              // Required headers
              "HTTP-Referer": "http://localhost",

              "X-Title": "AI Chatbot Expo App",
            },
          },
        );

        break;
      } catch (err: any) {
        if (err.response?.status === 429) {
          console.log("Rate limited, retrying...");

          await delay(2000);
        } else {
          throw err;
        }
      }
    }

    const aiReply = response?.data?.choices[0]?.message;

    if (!aiReply) {
      return "No response from AI.";
    }

    // Save AI reply
    chatHistory.push(aiReply);

    return aiReply.content;
  } catch (error: any) {
    console.log("AI Error:", error.response?.data || error.message);

    return "AI is busy. Please try again.";
  }
};
