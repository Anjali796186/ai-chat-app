import React, { useEffect, useRef } from "react";

import { Animated, StyleSheet, View } from "react-native";

const TypingDots = () => {
  const dot1 = useRef(new Animated.Value(0)).current;

  const dot2 = useRef(new Animated.Value(0)).current;

  const dot3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animateDot = (dot: Animated.Value, delay: number) => {
      return Animated.loop(
        Animated.sequence([
          Animated.delay(delay),

          Animated.timing(dot, {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
          }),

          Animated.timing(dot, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
          }),
        ]),
      );
    };

    Animated.parallel([
      animateDot(dot1, 0),
      animateDot(dot2, 150),
      animateDot(dot3, 300),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.dot,
          {
            opacity: dot1,
          },
        ]}
      />

      <Animated.View
        style={[
          styles.dot,
          {
            opacity: dot2,
          },
        ]}
      />

      <Animated.View
        style={[
          styles.dot,
          {
            opacity: dot3,
          },
        ]}
      />
    </View>
  );
};

export default TypingDots;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#999",
    marginHorizontal: 3,
  },
});
