// src/screens/CirclesScreen.js
import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, FlatList, ActivityIndicator } from "react-native";
import { getCircles } from "../services/firebase";
import { C } from "../utils/theme";

// Seed circles in Firestore if empty — run once from Firebase Console or use this helper
export const SEED_CIRCLES = [
  { id: "new-moms",     name: "New Moms",     emoji: "🌸", color: "#FF8A80", desc: "For moms with babies 0–12 months", members: 0 },
  { id: "single-moms",  name: "Single Moms",  emoji: "💪", color: "#6EC6CA", desc: "You are stronger than you know",    members: 0 },
  { id: "mental-health",name: "Mental Health", emoji: "🧠", color: "#C3AED6", desc: "Safe space to talk & heal",          members: 0 },
];

export default function CirclesScreen({ navigation }) {
  const [circles, setCircles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = getCircles((data) => {
      // fall back to seed data if Firestore is empty
      setCircles(data.length ? data : SEED_CIRCLES);
      setLoading(false);
    });
    return unsub;
  }, []);

  if (loading) return <ActivityIndicator style={{ flex: 1 }} color={C.coral} />;

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>Support Circles 🤝</Text>
        <Text style={styles.sub}>Find your people. You belong here.</Text>
      </View>
      <FlatList
        data={circles}
        keyExtractor={i => i.id}
        contentContainerStyle={{ padding: 20, gap: 14 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate("Chat", { circle: item })}
          >
            <View style={[styles.iconBox, { backgroundColor: item.color + "25" }]}>
              <Text style={{ fontSize: 26 }}>{item.emoji}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.circleName}>{item.name}</Text>
              <Text style={styles.circleDesc}>{item.desc}</Text>
              <View style={styles.activeRow}>
                <View style={styles.dot} />
                <Text style={styles.activeText}>{item.members || 0} moms active</Text>
              </View>
            </View>
            <Text style={{ color: C.textLight, fontSize: 18 }}>›</Text>
          </TouchableOpacity>
        )}
        ListFooterComponent={
          <View style={styles.requestCard}>
            <Text style={{ fontSize: 28, marginBottom: 8 }}>✨</Text>
            <Text style={styles.requestTitle}>Request a new circle?</Text>
            <Text style={styles.requestSub}>We'll create a space just for your community</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.cream },
  header: { padding: 20, paddingBottom: 0 },
  title: { fontSize: 26, fontWeight: "700", color: C.text },
  sub: { fontSize: 14, color: C.textMid, marginTop: 4 },
  card: { backgroundColor: C.white, borderRadius: 20, padding: 16, flexDirection: "row", alignItems: "center", gap: 14, shadowColor: "#c87070", shadowOpacity: 0.1, shadowRadius: 12, elevation: 2 },
  iconBox: { width: 56, height: 56, borderRadius: 18, alignItems: "center", justifyContent: "center" },
  circleName: { fontSize: 16, fontWeight: "700", color: C.text },
  circleDesc: { fontSize: 12, color: C.textMid, marginTop: 2 },
  activeRow: { flexDirection: "row", alignItems: "center", gap: 4, marginTop: 6 },
  dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: "#4CAF50" },
  activeText: { fontSize: 11, color: C.textLight },
  requestCard: { backgroundColor: "#FF8A8010", borderRadius: 20, padding: 20, alignItems: "center", marginTop: 4 },
  requestTitle: { fontSize: 16, fontWeight: "700", color: C.text },
  requestSub: { fontSize: 13, color: C.textMid, marginTop: 4, textAlign: "center" },
});
