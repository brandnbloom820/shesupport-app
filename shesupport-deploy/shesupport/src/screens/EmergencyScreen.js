// src/screens/EmergencyScreen.js
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Linking } from "react-native";
import { C } from "../utils/theme";

const LINES = [
  { label: "Women Helpline", number: "181",           emoji: "👩", color: C.coral },
  { label: "Police Emergency", number: "100",          emoji: "🚔", color: "#5C6BC0" },
  { label: "Mental Health",   number: "1800-599-0019", emoji: "🧠", color: C.teal },
];

export default function EmergencyScreen() {
  const call = (number) => Linking.openURL(`tel:${number}`);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: C.cream }} contentContainerStyle={{ padding: 20 }}>
      <View style={styles.heroSection}>
        <Text style={{ fontSize: 48 }}>🛟</Text>
        <Text style={styles.heroTitle}>You Are Safe Here</Text>
        <Text style={styles.heroSub}>Reach out. Help is just one call away.</Text>
      </View>

      {/* Big red CTA */}
      <TouchableOpacity style={styles.bigCta} onPress={() => call("181")}>
        <Text style={styles.bigCtaTitle}>🚨 I Need Immediate Help</Text>
        <Text style={styles.bigCtaSub}>Tap to call Women's Helpline now</Text>
        <View style={styles.bigCtaBtn}>
          <Text style={styles.bigCtaBtnText}>📞 Call 181 Now</Text>
        </View>
      </TouchableOpacity>

      {/* All lines */}
      <View style={{ gap: 12, marginBottom: 20 }}>
        {LINES.map(l => (
          <View key={l.label} style={styles.card}>
            <View style={[styles.lineIcon, { backgroundColor: l.color + "20" }]}>
              <Text style={{ fontSize: 22 }}>{l.emoji}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.lineName}>{l.label}</Text>
              <Text style={[styles.lineNum, { color: l.color }]}>{l.number}</Text>
            </View>
            <TouchableOpacity onPress={() => call(l.number)} style={styles.callBtn}>
              <Text style={styles.callBtnText}>Call</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      {/* Message */}
      <View style={styles.compassionCard}>
        <Text style={styles.compassionText}>
          💜 You are <Text style={{ fontWeight: "700" }}>not</Text> a burden.{"\n"}
          Asking for help is an act of courage.{"\n"}
          We are proud of you.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  heroSection: { alignItems: "center", marginBottom: 24 },
  heroTitle: { fontSize: 26, fontWeight: "700", color: C.text, marginTop: 10 },
  heroSub: { fontSize: 14, color: C.textMid, marginTop: 6 },
  bigCta: { backgroundColor: "#E53935", borderRadius: 20, padding: 22, alignItems: "center", marginBottom: 20 },
  bigCtaTitle: { fontSize: 20, fontWeight: "700", color: "#fff" },
  bigCtaSub: { fontSize: 13, color: "rgba(255,255,255,0.85)", marginTop: 4, marginBottom: 14 },
  bigCtaBtn: { backgroundColor: "#fff", borderRadius: 50, paddingHorizontal: 28, paddingVertical: 12 },
  bigCtaBtnText: { color: "#E53935", fontSize: 16, fontWeight: "700" },
  card: { backgroundColor: C.white, borderRadius: 20, padding: 16, flexDirection: "row", alignItems: "center", gap: 14, shadowColor: "#c87070", shadowOpacity: 0.1, shadowRadius: 10, elevation: 2 },
  lineIcon: { width: 48, height: 48, borderRadius: 14, alignItems: "center", justifyContent: "center" },
  lineName: { fontSize: 15, fontWeight: "700", color: C.text },
  lineNum: { fontSize: 13, fontWeight: "600", marginTop: 2 },
  callBtn: { borderWidth: 1.5, borderColor: C.coral, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 7 },
  callBtnText: { color: C.coral, fontWeight: "600", fontSize: 13 },
  compassionCard: { backgroundColor: C.lavLight, borderRadius: 20, padding: 20, alignItems: "center" },
  compassionText: { fontSize: 15, color: C.text, lineHeight: 26, textAlign: "center" },
});
