import React from "react";
import { Dimensions, StyleSheet, Text, View } from "react-native";

import { Colors } from "../constants/colors";
import { Message } from "../types/message";

interface Props {
  message: Message;
}

const { width } = Dimensions.get("window");

// Responsive bubble width
const getBubbleWidth = () => {
  if (width >= 900) return width * 0.5; // iPad
  if (width >= 600) return width * 0.65; // tablet
  return width * 0.8; // mobile
};

const ChatBubble: React.FC<Props> = ({ message }) => {
  const isUser = message.sender === "user";

  return (
    <View
      style={[styles.wrapper, isUser ? styles.userWrapper : styles.aiWrapper]}
    >
      <View
        style={[
          styles.bubble,
          {
            backgroundColor: isUser ? Colors.primary : "#F1F5F9",
            maxWidth: getBubbleWidth(),
          },
        ]}
      >
        <Text
          style={[
            styles.text,
            {
              color: isUser ? "#fff" : "#111",
            },
          ]}
        >
          {message.text}
        </Text>
      </View>
    </View>
  );
};

export default ChatBubble;

const styles = StyleSheet.create({
  wrapper: {
    marginVertical: 6,
    paddingHorizontal: 12,
  },

  userWrapper: {
    alignItems: "flex-end",
  },

  aiWrapper: {
    alignItems: "flex-start",
  },

  bubble: {
    padding: 14,
    borderRadius: 18,
  },

  text: {
    fontSize: 16,
    lineHeight: 22,
  },
});
