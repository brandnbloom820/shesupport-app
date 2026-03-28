// src/screens/CalmMindScreen.js
import React, { useEffect, useRef, useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  Animated, Easing, ScrollView, Alert,
} from "react-native";
import { saveMoodLog } from "../services/firebase";
import { useAuth } from "../context/AuthContext";
import { C } from "../utils/theme";

const MOODS = [
  { key: "overthinking", label: "Overthinking", emoji: "💭", color: C.lavender },
  { key: "anxious",      label: "Anxious",       emoji: "😰", color: C.coral },
  { key: "low",          label: "Feeling Low",   emoji: "😔", color: "#90CAF9" },
  { key: "okay",         label: "I'm Okay",      emoji: "😊", color: C.teal },
];

const OPTIONS = [
  { key: "breath",  icon: "🌬", label: "2-Min Breathing", sub: "Animated breathing guide" },
  { key: "journal", icon: "📝", label: "Thought Dump",    sub: "Write it all out, privately" },
  { key: "talk",    icon: "💬", label: "Talk to Someone", sub: "Join a Support Circle" },
];

// ─── Breathing ───────────────────────────────────────────────
function BreathingView({ onBack }) {
  const scaleAnim = useRef(new Animated.Value(0.5)).current;
  const [phase, setPhase] = useState("inhale");
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  const animate = (cycles = 0) => {
    if (cycles >= 4) { setDone(true); return; }
    setPhase("inhale");
    Animated.timing(scaleAnim, { toValue: 1, duration: 4000, easing: Easing.inOut(Easing.ease), useNativeDriver: true }).start(() => {
      setPhase("exhale");
      setCount(cycles + 1);
      Animated.timing(scaleAnim, { toValue: 0.5, duration: 4000, easing: Easing.inOut(Easing.ease), useNativeDriver: true }).start(() => animate(cycles + 1));
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.centerPage}>
      <TouchableOpacity onPress={onBack} style={styles.backBtn}><Text style={styles.backText}>← Back</Text></TouchableOpacity>
      <Text style={styles.pageTitle}>Breathing Space 🌬</Text>
      <Text style={styles.pageSub}>Follow the circle. Breathe slowly.</Text>
      <Animated.View style={[styles.breathCircle, { transform: [{ scale: scaleAnim }] }]}>
        <Text style={styles.breathLabel}>{count === 0 ? "Ready" : phase === "inhale" ? "Inhale" : "Exhale"}</Text>
      </Animated.View>
      {count > 0 && !done && <Text style={styles.breathCount}>Breath {count} of 4</Text>}
      {done
        ? <><Text style={styles.doneText}>Well done 💙</Text><TouchableOpacity style={styles.btnSecondary} onPress={onBack}><Text style={styles.btnSecondaryText}>Back to options</Text></TouchableOpacity></>
        : count === 0 && <TouchableOpacity style={styles.btnPrimary} onPress={() => animate(0)}><Text style={styles.btnPrimaryText}>Begin Breathing</Text></TouchableOpacity>
      }
    </ScrollView>
  );
}

// ─── Journal ─────────────────────────────────────────────────
function JournalView({ onBack }) {
  const { user } = useAuth();
  const [text, setText] = useState("");
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    if (!text.trim()) return;
    await saveMoodLog(user.uid, { type: "journal", content: text });
    setSaved(true);
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <TouchableOpacity onPress={onBack} style={styles.backBtn}><Text style={styles.backText}>← Back</Text></TouchableOpacity>
      <Text style={styles.pageTitle}>Thought Dump 📝</Text>
      <Text style={styles.pageSub}>Just write. No one is watching. It all stays private.</Text>
      <TextInput
        style={styles.journalInput}
        value={text} onChangeText={setText}
        placeholder="What's on your mind today? Let it all out…"
        multiline
        placeholderTextColor={C.textLight}
      />
      {!saved
        ? <TouchableOpacity style={styles.btnSecondary} onPress={handleSave}><Text style={styles.btnSecondaryText}>Save to my journal 💜</Text></TouchableOpacity>
        : <View style={styles.savedBanner}><Text style={styles.savedText}>✅ Saved safely. You did great.</Text></View>
      }
    </ScrollView>
  );
}

// ─── Main ─────────────────────────────────────────────────────
export default function CalmMindScreen({ navigation }) {
  const [step, setStep] = useState("mood"); // mood | options | breath | journal | okay
  const [mood, setMood] = useState(null);

  if (step === "breath")   return <BreathingView onBack={() => setStep("options")} />;
  if (step === "journal")  return <JournalView   onBack={() => setStep("options")} />;

  if (step === "okay") return (
    <ScrollView contentContainerStyle={styles.centerPage}>
      <Text style={{ fontSize: 64, marginBottom: 16 }}>🌸</Text>
      <Text style={styles.pageTitle}>That's beautiful.</Text>
      <Text style={[styles.pageSub, { textAlign: "center" }]}>You are doing so well, mama. Keep shining. 🌟</Text>
      <TouchableOpacity style={styles.btnPrimary} onPress={() => setStep("mood")}><Text style={styles.btnPrimaryText}>Check In Again</Text></TouchableOpacity>
    </ScrollView>
  );

  if (step === "options") return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <TouchableOpacity onPress={() => setStep("mood")} style={styles.backBtn}><Text style={styles.backText}>← Back</Text></TouchableOpacity>
      <Text style={styles.pageTitle}>You're not alone 🤍</Text>
      <Text style={styles.pageSub}>What would help most right now?</Text>
      <View style={{ gap: 14, marginTop: 12 }}>
        {OPTIONS.map(o => (
          <TouchableOpacity key={o.key} style={styles.optionCard}
            onPress={() => o.key === "talk" ? navigation.navigate("Circles") : setStep(o.key)}>
            <View style={styles.optionIcon}><Text style={{ fontSize: 24 }}>{o.icon}</Text></View>
            <View style={{ flex: 1 }}>
              <Text style={styles.optionLabel}>{o.label}</Text>
              <Text style={styles.optionSub}>{o.sub}</Text>
            </View>
            <Text style={{ color: C.textLight }}>›</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );

  // Mood picker (default step)
  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Text style={styles.pageTitle}>Calm Mind 🧠</Text>
      <Text style={styles.pageSub}>How are you feeling right now?</Text>
      <View style={styles.moodGrid}>
        {MOODS.map(m => (
          <TouchableOpacity key={m.key} style={[styles.moodCard, { backgroundColor: m.color + "18", borderColor: m.color + "30" }]}
            onPress={() => { setMood(m.key); setStep(m.key === "okay" ? "okay" : "options"); }}>
            <Text style={{ fontSize: 36 }}>{m.emoji}</Text>
            <Text style={styles.moodLabel}>{m.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  pageTitle: { fontSize: 24, fontWeight: "700", color: C.text, marginBottom: 6 },
  pageSub: { fontSize: 14, color: C.textMid, marginBottom: 20 },
  backBtn: { marginBottom: 16 },
  backText: { fontSize: 15, color: C.textMid },
  moodGrid: { flexDirection: "row", flexWrap: "wrap", gap: 14 },
  moodCard: { width: "47%", borderRadius: 20, borderWidth: 1.5, padding: 22, alignItems: "center" },
  moodLabel: { fontSize: 14, fontWeight: "600", color: C.text, marginTop: 10 },
  optionCard: { backgroundColor: C.white, borderRadius: 20, padding: 16, flexDirection: "row", alignItems: "center", gap: 14, shadowColor: "#c87070", shadowOpacity: 0.1, shadowRadius: 12, elevation: 2 },
  optionIcon: { width: 50, height: 50, borderRadius: 15, backgroundColor: C.lavLight, alignItems: "center", justifyContent: "center" },
  optionLabel: { fontSize: 16, fontWeight: "700", color: C.text },
  optionSub: { fontSize: 12, color: C.textMid, marginTop: 2 },
  centerPage: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24 },
  breathCircle: { width: 160, height: 160, borderRadius: 80, backgroundColor: C.teal, alignItems: "center", justifyContent: "center", marginVertical: 32, shadowColor: C.teal, shadowOpacity: 0.4, shadowRadius: 30, elevation: 8 },
  breathLabel: { color: C.white, fontSize: 17, fontWeight: "700" },
  breathCount: { color: C.textLight, fontSize: 13, marginBottom: 20 },
  doneText: { fontSize: 22, fontWeight: "700", color: C.text, marginBottom: 16 },
  btnPrimary: { backgroundColor: C.teal, borderRadius: 50, paddingHorizontal: 32, paddingVertical: 14, marginTop: 8 },
  btnPrimaryText: { color: C.white, fontWeight: "600", fontSize: 16 },
  btnSecondary: { borderWidth: 2, borderColor: C.coral, borderRadius: 50, paddingHorizontal: 24, paddingVertical: 12, alignItems: "center", marginTop: 12 },
  btnSecondaryText: { color: C.coral, fontWeight: "600", fontSize: 15 },
  journalInput: { borderWidth: 2, borderColor: C.lavender + "50", borderRadius: 16, padding: 16, fontSize: 15, color: C.text, backgroundColor: C.cream, minHeight: 200, textAlignVertical: "top", lineHeight: 24, marginBottom: 16 },
  savedBanner: { backgroundColor: C.teal + "20", borderRadius: 12, padding: 14, alignItems: "center" },
  savedText: { color: C.tealDark, fontSize: 15, fontWeight: "600" },
  lavLight: "#EDE7F6",
});
