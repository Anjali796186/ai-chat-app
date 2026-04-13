import React from "react";

import { Dimensions, StyleSheet, View } from "react-native";

import TypingDots from "./TypingDots";

const { width } = Dimensions.get("window");

const TypingBubble = () => {
  const bubbleWidth = width > 768 ? width * 0.4 : width * 0.6;

  return (
    <View style={styles.wrapper}>
      <View
        style={[
          styles.bubble,
          {
            maxWidth: bubbleWidth,
          },
        ]}
      >
        <TypingDots />
      </View>
    </View>
  );
};

export default TypingBubble;

const styles = StyleSheet.create({
  wrapper: {
    alignItems: "flex-start",
    paddingHorizontal: 12,
    marginVertical: 6,
  },

  bubble: {
    backgroundColor: "#F1F5F9",
    padding: 14,
    borderRadius: 18,
  },
});
