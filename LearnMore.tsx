import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useRef } from "react";
import { Animated, Dimensions, ScrollView, StyleSheet, Text, View } from "react-native";

const { width } = Dimensions.get("window");

export default function LearnMorePremium() {
  const title = "About Hunger Connect";
  const letters = title.split("");

  const creators = ["G.M Siddharth Ranjan", "Raksit", "Yashwin Kumaar", "Aswanth", "Jeevan"];

  // Create animated values for each letter
  const animValues = useRef(letters.map(() => new Animated.Value(0))).current;

  useEffect(() => {
    const animations = animValues.map((anim, index) =>
      Animated.timing(anim, {
        toValue: 1,
        duration: 800,
        delay: index * 50,
        useNativeDriver: true,
      })
    );
    Animated.stagger(50, animations).start();
  }, [animValues]);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Gradient Header */}
      <LinearGradient colors={["#0a0a0a", "#1a1a2e", "#16213e"]} style={styles.header}>
        <View style={styles.titleContainer}>
          {letters.map((letter, index) => (
            <Animated.Text
              key={index}
              style={[
                styles.titleLetter,
                {
                  opacity: animValues[index],
                  transform: [
                    {
                      rotate: animValues[index].interpolate({
                        inputRange: [0, 1],
                        outputRange: ["-10deg", "0deg"],
                      }),
                    },
                    {
                      translateY: animValues[index].interpolate({
                        inputRange: [0, 1],
                        outputRange: [10, 0],
                      }),
                    },
                  ],
                },
              ]}
            >
              {letter}
            </Animated.Text>
          ))}
        </View>
      </LinearGradient>

      {/* Paragraphs */}
      <View style={styles.paragraphs}>
        <Text style={styles.paragraph}>
          Hunger Connect is a platform designed to reduce food waste by connecting donors with those in need.
        </Text>
        <Text style={styles.paragraph}>
          Through real-time maps and notifications, users can locate available meals nearby, track their impact, and join a caring network.
        </Text>
        <Text style={styles.paragraph}>
          By bridging the gap between surplus and demand, Hunger Connect helps create a sustainable, hunger-free society while fostering community engagement.
        </Text>
      </View>

      {/* Creators Column */}
      <View style={styles.creatorsContainer}>
        <Text style={styles.creatorsTitle}>Creators</Text>
        <View style={styles.creatorsGrid}>
          {creators.map((name, index) => (
            <View key={index} style={styles.creatorCard}>
              <Text style={styles.creatorText}>{name}</Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0a0a0a" },
  content: { paddingBottom: 40 },
  header: {
    paddingVertical: 50,
    paddingHorizontal: 20,
    alignItems: "center",
    marginBottom: 20,
  },
  titleContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  titleLetter: {
    fontSize: 32,
    fontWeight: "bold",
    letterSpacing: 2,
    color: "#00d4ff",
  },
  paragraphs: { paddingHorizontal: 20 },
  paragraph: {
    fontSize: 16,
    color: "#ffffff",
    lineHeight: 24,
    marginBottom: 15,
    opacity: 0.9,
  },
  creatorsContainer: { marginTop: 30, alignItems: "center" },
  creatorsTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fb5607",
    marginBottom: 10,
  },
  creatorsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  creatorCard: {
    backgroundColor: "#1a1a2e",
    margin: 5,
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 12,
    minWidth: width * 0.4,
    alignItems: "center",
  },
  creatorText: { color: "#ffffff", fontWeight: "600", textAlign: "center" },
});
