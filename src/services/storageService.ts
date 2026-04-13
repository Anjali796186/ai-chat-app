import AsyncStorage from "@react-native-async-storage/async-storage";
import { Message } from "../types/message";

const CHAT_KEY = "CHAT_HISTORY";

// Save messages
export const saveChatHistory = async (messages: Message[]) => {
  try {
    await AsyncStorage.setItem(CHAT_KEY, JSON.stringify(messages));
  } catch (error) {
    console.log("Save Error:", error);
  }
};

// Load messages
export const loadChatHistory = async (): Promise<Message[]> => {
  try {
    const data = await AsyncStorage.getItem(CHAT_KEY);

    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.log("Load Error:", error);

    return [];
  }
};

// Clear history
export const clearChatHistory = async () => {
  try {
    await AsyncStorage.removeItem(CHAT_KEY);
  } catch (error) {
    console.log("Clear Error:", error);
  }
};
