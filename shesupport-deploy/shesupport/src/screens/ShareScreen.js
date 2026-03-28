// src/screens/ShareScreen.js
import React, { useEffect, useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity, FlatList,
  StyleSheet, Alert, ActivityIndicator, Modal, ScrollView,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { getResources, createResource } from "../services/firebase";
import { useAuth } from "../context/AuthContext";
import { C } from "../utils/theme";

const TYPE_COLORS = { Donate: { bg: "#6EC6CA20", text: "#4A9FA3" }, Swap: { bg: "#C3AED630", text: "#7B5EA7" } };

export default function ShareScreen() {
  const { user, profile } = useAuth();
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ title: "", desc: "", type: "Donate" });
  const [imageFile, setImageFile] = useState(null);
  const [posting, setPosting] = useState(false);

  useEffect(() => {
    const unsub = getResources((data) => { setResources(data); setLoading(false); });
    return unsub;
  }, []);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, quality: 0.7 });
    if (!result.canceled) setImageFile(result.assets[0]);
  };

  const handlePost = async () => {
    if (!form.title.trim()) return Alert.alert("Please add a title");
    setPosting(true);
    try {
      let file = null;
      if (imageFile) {
        const resp = await fetch(imageFile.uri);
        const blob = await resp.blob();
        file = { ...blob, name: `resource_${Date.now()}.jpg` };
      }
      await createResource({
        title: form.title,
        desc: form.desc,
        type: form.type,
        userId: user.uid,
        username: profile?.name || "Mama",
      }, file);
      setModalOpen(false);
      setForm({ title: "", desc: "", type: "Donate" });
      setImageFile(null);
    } catch (e) {
      Alert.alert("Error", e.message);
    } finally {
      setPosting(false);
    }
  };

  const renderItem = ({ item }) => {
    const tc = TYPE_COLORS[item.type] || TYPE_COLORS.Donate;
    return (
      <View style={styles.card}>
        <View style={styles.cardTop}>
          <Text style={styles.cardTitle}>{item.title}</Text>
          <View style={[styles.typeBadge, { backgroundColor: tc.bg }]}>
            <Text style={[styles.typeText, { color: tc.text }]}>{item.type}</Text>
          </View>
        </View>
        <Text style={styles.cardDesc}>{item.desc}</Text>
        <View style={styles.cardFooter}>
          <Text style={styles.cardUser}>by {item.username}</Text>
          <TouchableOpacity style={styles.msgBtn}>
            <Text style={styles.msgBtnText}>Message 💬</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: C.cream }}>
      <View style={styles.topBar}>
        <View>
          <Text style={styles.title}>Share & Help 💌</Text>
          <Text style={styles.sub}>Resources from moms, for moms</Text>
        </View>
        <TouchableOpacity style={styles.addBtn} onPress={() => setModalOpen(true)}>
          <Text style={styles.addBtnText}>+ Share</Text>
        </TouchableOpacity>
      </View>

      {loading
        ? <ActivityIndicator style={{ flex: 1 }} color={C.coral} />
        : <FlatList
            data={resources}
            keyExtractor={i => i.id}
            renderItem={renderItem}
            contentContainerStyle={{ padding: 20, gap: 14 }}
            ListEmptyComponent={<Text style={styles.empty}>No posts yet. Be the first to share! 🌸</Text>}
            ListFooterComponent={
              <View style={styles.requestCard}>
                <Text style={{ fontSize: 22, marginBottom: 6 }}>🙏</Text>
                <Text style={styles.requestTitle}>Need something?</Text>
                <Text style={styles.requestSub}>Ask the community — moms love to help</Text>
                <TouchableOpacity style={styles.reqBtn} onPress={() => setModalOpen(true)}>
                  <Text style={styles.reqBtnText}>Request an Item</Text>
                </TouchableOpacity>
              </View>
            }
          />
      }

      {/* Post Modal */}
      <Modal visible={modalOpen} animationType="slide" presentationStyle="pageSheet">
        <ScrollView style={{ flex: 1, backgroundColor: C.cream }} contentContainerStyle={{ padding: 24 }}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Share Something 💌</Text>
            <TouchableOpacity onPress={() => setModalOpen(false)}>
              <Text style={{ fontSize: 24, color: C.textLight }}>✕</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>What are you sharing?</Text>
          <TextInput style={styles.input} value={form.title} onChangeText={t => setForm(f => ({ ...f, title: t }))} placeholder="Baby clothes, stroller, diapers…" />

          <Text style={styles.label}>Description</Text>
          <TextInput style={[styles.input, { height: 90 }]} value={form.desc} onChangeText={t => setForm(f => ({ ...f, desc: t }))} placeholder="Tell other moms about it…" multiline />

          <Text style={styles.label}>Type</Text>
          <View style={{ flexDirection: "row", gap: 10, marginBottom: 16 }}>
            {["Donate", "Swap"].map(t => (
              <TouchableOpacity key={t} onPress={() => setForm(f => ({ ...f, type: t }))} style={[styles.typePill, form.type === t && styles.typePillActive]}>
                <Text style={[styles.typePillText, form.type === t && { color: C.white }]}>{t === "Donate" ? "🎁 Donate" : "🔄 Swap"}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity style={styles.imgPicker} onPress={pickImage}>
            <Text style={{ fontSize: 28 }}>{imageFile ? "✅" : "📷"}</Text>
            <Text style={{ color: C.textLight, fontSize: 13, marginTop: 4 }}>{imageFile ? "Photo selected" : "Add a photo (optional)"}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.postBtn} onPress={handlePost} disabled={posting}>
            {posting ? <ActivityIndicator color={C.white} /> : <Text style={styles.postBtnText}>Post to Community 🌸</Text>}
          </TouchableOpacity>
        </ScrollView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  topBar: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", padding: 20 },
  title: { fontSize: 24, fontWeight: "700", color: C.text },
  sub: { fontSize: 13, color: C.textMid, marginTop: 2 },
  addBtn: { backgroundColor: C.coral, borderRadius: 20, paddingHorizontal: 16, paddingVertical: 9 },
  addBtnText: { color: C.white, fontWeight: "600", fontSize: 14 },
  card: { backgroundColor: C.white, borderRadius: 20, padding: 16, shadowColor: "#c87070", shadowOpacity: 0.1, shadowRadius: 12, elevation: 2 },
  cardTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 6 },
  cardTitle: { fontSize: 15, fontWeight: "700", color: C.text, flex: 1, marginRight: 8 },
  typeBadge: { borderRadius: 20, paddingHorizontal: 10, paddingVertical: 3 },
  typeText: { fontSize: 11, fontWeight: "600" },
  cardDesc: { fontSize: 12, color: C.textMid, marginBottom: 12, lineHeight: 18 },
  cardFooter: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  cardUser: { fontSize: 11, color: C.textLight },
  msgBtn: { borderWidth: 1.5, borderColor: C.coral, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 5 },
  msgBtnText: { fontSize: 12, color: C.coral, fontWeight: "600" },
  empty: { textAlign: "center", color: C.textLight, fontSize: 14, marginTop: 40 },
  requestCard: { backgroundColor: "#FF8A8010", borderRadius: 20, padding: 20, alignItems: "center", marginTop: 8 },
  requestTitle: { fontSize: 15, fontWeight: "700", color: C.text },
  requestSub: { fontSize: 12, color: C.textMid, marginTop: 4, textAlign: "center" },
  reqBtn: { marginTop: 12, backgroundColor: C.coral, borderRadius: 20, paddingHorizontal: 20, paddingVertical: 10 },
  reqBtnText: { color: C.white, fontWeight: "600", fontSize: 14 },
  modalHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 20 },
  modalTitle: { fontSize: 22, fontWeight: "700", color: C.text },
  label: { fontSize: 13, color: C.textMid, marginBottom: 6, marginTop: 12 },
  input: { borderWidth: 1.5, borderColor: C.creamDeep, borderRadius: 12, padding: 12, fontSize: 14, backgroundColor: C.white, color: C.text },
  typePill: { flex: 1, padding: 12, borderRadius: 10, backgroundColor: C.cream, alignItems: "center" },
  typePillActive: { backgroundColor: C.teal },
  typePillText: { fontSize: 14, fontWeight: "600", color: C.textMid },
  imgPicker: { borderWidth: 2, borderStyle: "dashed", borderColor: C.creamDeep, borderRadius: 12, padding: 20, alignItems: "center", marginBottom: 16 },
  postBtn: { backgroundColor: C.teal, borderRadius: 50, padding: 14, alignItems: "center" },
  postBtnText: { color: C.white, fontSize: 16, fontWeight: "600" },
});
