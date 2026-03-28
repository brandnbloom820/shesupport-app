// src/screens/ProfileScreen.js
import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Switch, Alert } from "react-native";
import { logoutUser, updateUserProfile } from "../services/firebase";
import { useAuth } from "../context/AuthContext";
import { C } from "../utils/theme";

export default function ProfileScreen() {
  const { user, profile, setProfile } = useAuth();
  const [anonymous, setAnonymous] = useState(profile?.anonymous || false);
  const [saving, setSaving] = useState(false);

  const toggleAnon = async (val) => {
    setAnonymous(val);
    setSaving(true);
    try {
      await updateUserProfile(user.uid, { anonymous: val });
      setProfile(p => ({ ...p, anonymous: val }));
    } catch (e) { Alert.alert("Error", e.message); }
    finally { setSaving(false); }
  };

  const handleLogout = () => {
    Alert.alert("Sign Out", "Are you sure?", [
      { text: "Cancel", style: "cancel" },
      { text: "Sign Out", style: "destructive", onPress: logoutUser },
    ]);
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: C.cream }} contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
      {/* Avatar */}
      <View style={styles.avatarSection}>
        <View style={styles.avatar}>
          <Text style={{ fontSize: 36 }}>🌷</Text>
        </View>
        <Text style={styles.displayName}>{anonymous ? "Anonymous Mama 🎭" : (profile?.name || "Mama")}</Text>
        <Text style={styles.displaySub}>{profile?.stage || "Member"} · Joined recently</Text>
        <View style={styles.stageRow}>
          {profile?.stage && (
            <View style={styles.badge}><Text style={styles.badgeText}>{profile.stage}</Text></View>
          )}
        </View>
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        {[["3", "Circles"], ["7", "Posts"], ["12", "Shared"]].map(([n, l]) => (
          <View key={l} style={styles.statBox}>
            <Text style={styles.statNum}>{n}</Text>
            <Text style={styles.statLabel}>{l}</Text>
          </View>
        ))}
      </View>

      {/* Settings */}
      <View style={styles.settingsCard}>
        <Text style={styles.sectionLabel}>Settings</Text>

        <View style={styles.settingRow}>
          <View>
            <Text style={styles.settingTitle}>Anonymous Mode 🎭</Text>
            <Text style={styles.settingSub}>Hide your name in circles</Text>
          </View>
          <Switch
            value={anonymous} onValueChange={toggleAnon}
            thumbColor={anonymous ? C.teal : "#ccc"}
            trackColor={{ true: C.teal + "60" }}
            disabled={saving}
          />
        </View>

        <View style={[styles.settingRow, { borderBottomWidth: 0 }]}>
          <View>
            <Text style={styles.settingTitle}>🔒 Privacy & Safety</Text>
            <Text style={styles.settingSub}>Manage your data</Text>
          </View>
        </View>
      </View>

      {/* Account info */}
      <View style={styles.infoCard}>
        <Text style={styles.sectionLabel}>Account</Text>
        <Text style={styles.infoLine}>📧 {user?.email || user?.phoneNumber || "Anonymous"}</Text>
        <Text style={styles.infoLine}>🆔 {user?.uid?.slice(0, 12)}…</Text>
      </View>

      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>Sign Out</Text>
      </TouchableOpacity>

      <Text style={styles.footer}>SheSupport v1.0 · Made with 💕 for moms</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  avatarSection: { alignItems: "center", marginBottom: 24 },
  avatar: { width: 88, height: 88, borderRadius: 44, backgroundColor: C.coral + "30", alignItems: "center", justifyContent: "center", marginBottom: 12, shadowColor: C.coral, shadowOpacity: 0.2, shadowRadius: 16, elevation: 4 },
  displayName: { fontSize: 22, fontWeight: "700", color: C.text },
  displaySub: { fontSize: 13, color: C.textLight, marginTop: 2 },
  stageRow: { flexDirection: "row", gap: 8, marginTop: 10 },
  badge: { backgroundColor: C.coral + "20", borderRadius: 20, paddingHorizontal: 14, paddingVertical: 5 },
  badgeText: { color: C.coral, fontSize: 12, fontWeight: "600" },
  statsRow: { flexDirection: "row", gap: 10, marginBottom: 20 },
  statBox: { flex: 1, backgroundColor: C.white, borderRadius: 14, padding: 14, alignItems: "center", shadowColor: "#c87070", shadowOpacity: 0.1, shadowRadius: 10, elevation: 2 },
  statNum: { fontSize: 22, fontWeight: "700", color: C.coral },
  statLabel: { fontSize: 11, color: C.textLight, marginTop: 2 },
  settingsCard: { backgroundColor: C.white, borderRadius: 20, padding: 18, marginBottom: 14, shadowColor: "#c87070", shadowOpacity: 0.08, shadowRadius: 10, elevation: 1 },
  sectionLabel: { fontSize: 11, fontWeight: "700", color: C.textLight, textTransform: "uppercase", letterSpacing: 1, marginBottom: 12 },
  settingRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: C.creamDeep },
  settingTitle: { fontSize: 15, color: C.text, fontWeight: "500" },
  settingSub: { fontSize: 12, color: C.textLight, marginTop: 2 },
  infoCard: { backgroundColor: C.white, borderRadius: 20, padding: 18, marginBottom: 16, shadowColor: "#c87070", shadowOpacity: 0.08, shadowRadius: 10, elevation: 1 },
  infoLine: { fontSize: 13, color: C.textMid, marginBottom: 6 },
  logoutBtn: { borderWidth: 1.5, borderColor: "#EF5350", borderRadius: 50, padding: 14, alignItems: "center", marginBottom: 16 },
  logoutText: { color: "#EF5350", fontWeight: "600", fontSize: 15 },
  footer: { textAlign: "center", fontSize: 12, color: C.textLight },
});
