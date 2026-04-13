import React, { useEffect, useRef, useState } from "react";

import {
  Dimensions,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import ChatBubble from "../components/ChatBubble";

import MessageInput from "../components/MessageInput";

import { Message } from "../types/message";

import { sendMessageToAI } from "../services/aiService";

import { loadChatHistory, saveChatHistory } from "../services/storageService";

import TypingBubble from "../components/TypingBubble";

const { width } = Dimensions.get("window");

const ChatScreen = () => {
  const flatListRef = useRef<FlatList>(null);

  const [messages, setMessages] = useState<Message[]>([]);

  const [loading, setLoading] = useState(false);

  // ✅ Load history on start
  useEffect(() => {
    const initChat = async () => {
      const history = await loadChatHistory();

      if (history.length > 0) {
        setMessages(history);
      } else {
        // Welcome message
        setMessages([
          {
            id: "1",
            text: "Hello 👋\nHow can I help you today?",
            sender: "ai",
          },
        ]);
      }
    };

    initChat();
  }, []);

  // ✅ Save history automatically
  useEffect(() => {
    if (messages.length > 0) {
      saveChatHistory(messages);
    }
  }, [messages]);

  // Send Message
  const handleSend = async (text: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: "user",
    };

    setMessages((prev) => [...prev, userMessage]);

    setLoading(true);

    const reply = await sendMessageToAI(text);

    const aiMessage: Message = {
      id: Date.now().toString(),
      text: reply,
      sender: "ai",
    };

    setMessages((prev) => [...prev, aiMessage]);

    setLoading(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        {/* Chat Area */}
        <View
          style={[styles.chatContainer, width > 768 && styles.tabletContainer]}
        >
          <FlatList
            ref={flatListRef}
            data={messages}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <ChatBubble message={item} />}
            contentContainerStyle={styles.listContent}
            onContentSizeChange={() =>
              flatListRef.current?.scrollToEnd({
                animated: true,
              })
            }
            ListFooterComponent={loading ? <TypingBubble /> : null}
            showsVerticalScrollIndicator={false}
          />
        </View>

        <MessageInput onSend={handleSend} />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ChatScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  chatContainer: {
    flex: 1,
  },

  tabletContainer: {
    maxWidth: 800,
    alignSelf: "center",
    width: "100%",
  },

  listContent: {
    paddingVertical: 10,
  },

  loader: {
    marginVertical: 12,
    alignItems: "center",
  },
});
