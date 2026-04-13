import { useRouter } from "expo-router";
import React, { useEffect } from "react";

import {
  ActivityIndicator,
  Dimensions,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { Colors } from "../src/constants/colors";

const { width } = Dimensions.get("window");

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/(tabs)");
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      {/* Logo */}
      <View style={styles.logoBox}>
        <Text style={styles.logo}>🤖</Text>
      </View>

      {/* Title */}
      <Text style={styles.title}>Welcome to AI Chatbot</Text>

      {/* Subtitle */}
      <Text style={styles.subtitle}>What can I help you with today?</Text>

      <ActivityIndicator size="large" color="white" style={{ marginTop: 30 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  logoBox: {
    width: width > 768 ? 120 : 90,
    height: width > 768 ? 120 : 90,
    borderRadius: 60,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },

  logo: {
    fontSize: width > 768 ? 50 : 40,
  },

  title: {
    fontSize: width > 768 ? 32 : 24,
    fontWeight: "bold",
    color: "white",
    marginBottom: 10,
  },

  subtitle: {
    fontSize: width > 768 ? 18 : 14,
    color: "white",
    textAlign: "center",
    opacity: 0.9,
  },
});
