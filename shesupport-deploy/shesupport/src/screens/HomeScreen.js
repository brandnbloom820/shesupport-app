// src/screens/HomeScreen.js
import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { useAuth } from "../context/AuthContext";
import { C } from "../utils/theme";

const CARDS = [
  { icon: "🤝", title: "Support Circles", sub: "Chat with moms who get it", screen: "Circles", color: "#FF8A8018", border: "#FF8A8030" },
  { icon: "💌", title: "Share & Help",    sub: "Give or receive resources",  screen: "Share",   color: "#6EC6CA18", border: "#6EC6CA30" },
  { icon: "🧠", title: "Calm Mind",       sub: "Breathe. Reflect. Reset.",    screen: "CalmMind",color: "#C3AED628", border: "#C3AED640" },
  { icon: "🚨", title: "Emergency Help",  sub: "Immediate support lines",     screen: "Emergency",color: "#FFEBEE",  border: "#EF535040" },
];

const MOODS = ["😊 Good", "😔 Low", "😰 Anxious", "💭 Thinking"];

export default function HomeScreen({ navigation }) {
  const { profile } = useAuth();
  const name = profile?.name || "Mama";

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      {/* Header */}
      <Text style={styles.greeting}>Good morning ☀️</Text>
      <Text style={styles.headline}>You are not alone, {name}.</Text>

      {/* Quote card */}
      <View style={styles.quoteCard}>
        <Text style={styles.quoteText}>
          "You are braver than you believe, stronger than you seem, and more loved than you know." 🌸
        </Text>
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        {[["316", "Moms Online"], ["12", "Active Circles"], ["94", "Items Shared"]].map(([n, l]) => (
          <View key={l} style={styles.statBox}>
            <Text style={styles.statNum}>{n}</Text>
            <Text style={styles.statLabel}>{l}</Text>
          </View>
        ))}
      </View>

      {/* Action cards */}
      <View style={styles.grid}>
        {CARDS.map(c => (
          <TouchableOpacity
            key={c.screen}
            style={[styles.card, { backgroundColor: c.color, borderColor: c.border }]}
            onPress={() => navigation.navigate(c.screen)}
          >
            <Text style={styles.cardIcon}>{c.icon}</Text>
            <Text style={styles.cardTitle}>{c.title}</Text>
            <Text style={styles.cardSub}>{c.sub}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Mood check-in */}
      <View style={styles.moodCard}>
        <Text style={styles.moodTitle}>Daily Check-in 🌙</Text>
        <Text style={styles.moodSub}>How are you feeling today?</Text>
        <View style={styles.moodRow}>
          {MOODS.map(m => (
            <TouchableOpacity
              key={m} style={styles.moodPill}
              onPress={() => navigation.navigate("CalmMind")}
            >
              <Text style={styles.moodPillText}>{m}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.cream },
  content: { padding: 20, paddingBottom: 40 },
  greeting: { fontSize: 14, color: C.textLight, marginBottom: 4 },
  headline: { fontSize: 26, fontWeight: "700", color: C.text, marginBottom: 14 },
  quoteCard: { backgroundColor: "#6EC6CA18", borderLeftWidth: 4, borderLeftColor: C.teal, borderRadius: 14, padding: 14, marginBottom: 20 },
  quoteText: { fontSize: 13, color: C.tealDark, lineHeight: 20 },
  statsRow: { flexDirection: "row", gap: 10, marginBottom: 20 },
  statBox: { flex: 1, backgroundColor: C.white, borderRadius: 14, padding: 14, alignItems: "center", shadowColor: "#c87070", shadowOpacity: 0.1, shadowRadius: 10, elevation: 2 },
  statNum: { fontSize: 22, fontWeight: "700", color: C.coral },
  statLabel: { fontSize: 11, color: C.textLight, marginTop: 2 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 14, marginBottom: 16 },
  card: { width: "47%", borderRadius: 20, borderWidth: 1.5, padding: 18 },
  cardIcon: { fontSize: 30, marginBottom: 8 },
  cardTitle: { fontSize: 15, fontWeight: "700", color: C.text },
  cardSub: { fontSize: 12, color: C.textMid, marginTop: 4 },
  moodCard: { backgroundColor: "#C3AED615", borderRadius: 20, padding: 18 },
  moodTitle: { fontSize: 16, fontWeight: "700", color: C.text },
  moodSub: { fontSize: 13, color: C.textMid, marginTop: 4, marginBottom: 12 },
  moodRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  moodPill: { backgroundColor: C.white, borderWidth: 1.5, borderColor: "#C3AED640", borderRadius: 20, paddingHorizontal: 12, paddingVertical: 6 },
  moodPillText: { fontSize: 12, color: C.text },
});
