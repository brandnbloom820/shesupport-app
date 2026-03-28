// src/screens/AuthScreen.js  (works on Expo + Web via react-native-web)
import React, { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ScrollView, Alert, ActivityIndicator, Switch,
} from "react-native";
import {
  registerUser, loginUser, createUserProfile,
  setupRecaptcha, sendOtp,
} from "../services/firebase";
import { useAuth } from "../context/AuthContext";
import { C, font } from "../utils/theme";

export default function AuthScreen() {
  const [mode, setMode] = useState("login"); // login | signup | phone
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [stage, setStage] = useState("");
  const [anonymous, setAnonymous] = useState(false);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [confirmResult, setConfirmResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const { setProfile } = useAuth();

  const stages = ["Pregnant", "Postpartum", "Single Mom"];

  const handleEmailAuth = async () => {
    if (!email || !password) return Alert.alert("Please fill in email and password");
    setLoading(true);
    try {
      let result;
      if (mode === "signup") {
        result = await registerUser(email, password);
        await createUserProfile(result.user.uid, {
          name: anonymous ? "Anonymous" : name || "Mama",
          stage,
          anonymous,
          email,
        });
      } else {
        await loginUser(email, password);
      }
    } catch (e) {
      Alert.alert("Oops", e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSendOtp = async () => {
    if (!phone) return Alert.alert("Enter your phone number");
    setLoading(true);
    try {
      // Web only: setupRecaptcha("recaptcha-container");
      const result = await sendOtp(phone);
      setConfirmResult(result);
    } catch (e) {
      Alert.alert("Error", e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (!otp || !confirmResult) return;
    setLoading(true);
    try {
      await confirmResult.confirm(otp);
    } catch (e) {
      Alert.alert("Invalid OTP", e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      {/* Logo */}
      <View style={styles.logoWrap}>
        <Text style={styles.logoEmoji}>🌷</Text>
        <Text style={styles.logoTitle}>SheSupport</Text>
        <Text style={styles.logoSub}>Moms Lifting Moms</Text>
      </View>

      {/* Mode Tabs */}
      <View style={styles.tabs}>
        {[["login","Sign In"],["signup","Join Us"],["phone","📱 OTP"]].map(([m, label]) => (
          <TouchableOpacity
            key={m} onPress={() => setMode(m)}
            style={[styles.tab, mode === m && styles.tabActive]}
          >
            <Text style={[styles.tabText, mode === m && styles.tabTextActive]}>{label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.card}>
        {/* Phone OTP flow */}
        {mode === "phone" && (
          <>
            <Text style={styles.label}>Phone Number</Text>
            <TextInput
              style={styles.input} value={phone} onChangeText={setPhone}
              placeholder="+91 XXXXXXXXXX" keyboardType="phone-pad"
            />
            {!confirmResult ? (
              <TouchableOpacity style={styles.btn} onPress={handleSendOtp} disabled={loading}>
                {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>Send OTP 📨</Text>}
              </TouchableOpacity>
            ) : (
              <>
                <Text style={styles.label}>Enter OTP</Text>
                <TextInput
                  style={styles.input} value={otp} onChangeText={setOtp}
                  placeholder="6-digit code" keyboardType="number-pad"
                />
                <TouchableOpacity style={styles.btn} onPress={handleVerifyOtp} disabled={loading}>
                  {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>Verify & Enter 🌸</Text>}
                </TouchableOpacity>
              </>
            )}
            {/* Web-only recaptcha container */}
            <View nativeID="recaptcha-container" />
          </>
        )}

        {/* Email flow */}
        {mode !== "phone" && (
          <>
            {mode === "signup" && (
              <>
                <View style={styles.row}>
                  <Switch value={anonymous} onValueChange={setAnonymous} thumbColor={anonymous ? C.teal : "#ccc"} />
                  <Text style={styles.switchLabel}>Stay Anonymous 🎭</Text>
                </View>
                {!anonymous && (
                  <>
                    <Text style={styles.label}>Your name (optional)</Text>
                    <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="What should we call you?" />
                  </>
                )}
                <Text style={styles.label}>My journey</Text>
                <View style={styles.stageRow}>
                  {stages.map(s => (
                    <TouchableOpacity
                      key={s} onPress={() => setStage(s)}
                      style={[styles.stagePill, stage === s && styles.stagePillActive]}
                    >
                      <Text style={[styles.stagePillText, stage === s && styles.stagePillTextActive]}>{s}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </>
            )}
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input} value={email} onChangeText={setEmail}
              placeholder="your@email.com" keyboardType="email-address" autoCapitalize="none"
            />
            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input} value={password} onChangeText={setPassword}
              placeholder="••••••••" secureTextEntry
            />
            <TouchableOpacity style={styles.btn} onPress={handleEmailAuth} disabled={loading}>
              {loading
                ? <ActivityIndicator color="#fff" />
                : <Text style={styles.btnText}>{mode === "login" ? "Welcome Back 🤍" : "Begin My Journey 🌸"}</Text>
              }
            </TouchableOpacity>
          </>
        )}
      </View>

      <Text style={styles.footer}>A safe space. Always anonymous-friendly. 🔒</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: C.cream, alignItems: "center", justifyContent: "center", padding: 20 },
  logoWrap: { alignItems: "center", marginBottom: 32 },
  logoEmoji: { fontSize: 52 },
  logoTitle: { fontSize: 32, fontWeight: "700", color: C.coral, marginTop: 6 },
  logoSub: { fontSize: 14, color: C.textMid, marginTop: 2 },
  tabs: { flexDirection: "row", marginBottom: 16, backgroundColor: C.white, borderRadius: 14, padding: 4 },
  tab: { flex: 1, paddingVertical: 10, alignItems: "center", borderRadius: 10 },
  tabActive: { backgroundColor: C.coral },
  tabText: { fontSize: 14, color: C.textMid, fontWeight: "600" },
  tabTextActive: { color: C.white },
  card: { width: "100%", maxWidth: 400, backgroundColor: C.white, borderRadius: 20, padding: 20, shadowColor: "#c87070", shadowOpacity: 0.12, shadowRadius: 20, elevation: 4 },
  label: { fontSize: 13, color: C.textMid, marginBottom: 6, marginTop: 10 },
  input: { borderWidth: 1.5, borderColor: C.creamDeep, borderRadius: 12, padding: 12, fontSize: 15, backgroundColor: C.cream, color: C.text },
  btn: { backgroundColor: C.coral, borderRadius: 50, padding: 14, alignItems: "center", marginTop: 16 },
  btnText: { color: C.white, fontSize: 16, fontWeight: "600" },
  row: { flexDirection: "row", alignItems: "center", marginVertical: 10 },
  switchLabel: { fontSize: 14, color: C.textMid, marginLeft: 10 },
  stageRow: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 4 },
  stagePill: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1.5, borderColor: C.creamDeep, backgroundColor: C.cream },
  stagePillActive: { backgroundColor: C.coral, borderColor: C.coral },
  stagePillText: { fontSize: 13, color: C.textMid, fontWeight: "600" },
  stagePillTextActive: { color: C.white },
  footer: { marginTop: 20, fontSize: 12, color: C.textLight, textAlign: "center" },
});
