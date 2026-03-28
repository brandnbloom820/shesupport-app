// src/screens/ChatScreen.js
import React, { useEffect, useRef, useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity, FlatList,
  StyleSheet, KeyboardAvoidingView, Platform, Switch,
} from "react-native";
import { subscribeToMessages, sendMessage } from "../services/firebase";
import { useAuth } from "../context/AuthContext";
import { C } from "../utils/theme";

export default function ChatScreen({ route }) {
  const { circle } = route.params;
  const { user, profile } = useAuth();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [anonymous, setAnonymous] = useState(false);
  const listRef = useRef();

  useEffect(() => {
    const unsub = subscribeToMessages(circle.id, setMessages);
    return unsub;
  }, [circle.id]);

  useEffect(() => {
    if (messages.length) listRef.current?.scrollToEnd({ animated: true });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const text = input.trim();
    setInput("");
    await sendMessage(circle.id, {
      text,
      userId: user.uid,
      username: anonymous ? "Anonymous 🎭" : (profile?.name || "Mama"),
    });
  };

  const renderMessage = ({ item }) => {
    const mine = item.userId === user?.uid;
    const time = item.createdAt?.toDate
      ? item.createdAt.toDate().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      : "";
    return (
      <View style={[styles.msgRow, mine && styles.msgRowMine]}>
        <View style={[styles.bubble, mine ? styles.bubbleMine : styles.bubbleOther]}>
          {!mine && <Text style={styles.username}>{item.username}</Text>}
          <Text style={[styles.msgText, mine && { color: C.white }]}>{item.text}</Text>
          <Text style={[styles.time, mine && { color: "rgba(255,255,255,0.7)" }]}>{time}</Text>
        </View>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: C.cream + "CC" }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={90}
    >
      {/* Circle header */}
      <View style={styles.header}>
        <Text style={{ fontSize: 26 }}>{circle.emoji}</Text>
        <View>
          <Text style={styles.headerTitle}>{circle.name}</Text>
          <Text style={styles.headerSub}>{circle.members || 0} moms · Real-time</Text>
        </View>
      </View>

      <FlatList
        ref={listRef}
        data={messages}
        keyExtractor={i => i.id}
        renderItem={renderMessage}
        contentContainerStyle={{ padding: 16, gap: 12 }}
        onContentSizeChange={() => listRef.current?.scrollToEnd()}
      />

      {/* Input bar */}
      <View style={styles.inputBar}>
        <View style={styles.anonRow}>
          <Switch
            value={anonymous} onValueChange={setAnonymous}
            thumbColor={anonymous ? C.teal : "#ccc"}
            trackColor={{ true: C.teal + "60" }}
          />
          <Text style={styles.anonLabel}>Anonymous 🎭</Text>
        </View>
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            value={input}
            onChangeText={setInput}
            placeholder="Share with love… 💕"
            onSubmitEditing={handleSend}
            returnKeyType="send"
            multiline
          />
          <TouchableOpacity style={styles.sendBtn} onPress={handleSend}>
            <Text style={{ color: C.white, fontSize: 18 }}>➤</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", gap: 12, padding: 16, backgroundColor: C.white, borderBottomWidth: 1, borderBottomColor: C.creamDeep },
  headerTitle: { fontSize: 17, fontWeight: "700", color: C.text },
  headerSub: { fontSize: 12, color: C.textLight },
  msgRow: { flexDirection: "row" },
  msgRowMine: { justifyContent: "flex-end" },
  bubble: { maxWidth: "75%", borderRadius: 18, padding: 12, backgroundColor: C.white, shadowColor: "#c87070", shadowOpacity: 0.08, shadowRadius: 8, elevation: 1 },
  bubbleMine: { backgroundColor: C.coral, borderBottomRightRadius: 4 },
  bubbleOther: { borderBottomLeftRadius: 4 },
  username: { fontSize: 11, color: C.textLight, marginBottom: 4 },
  msgText: { fontSize: 14, color: C.text, lineHeight: 20 },
  time: { fontSize: 10, color: C.textLight, marginTop: 4, textAlign: "right" },
  inputBar: { padding: 12, backgroundColor: C.white, borderTopWidth: 1, borderTopColor: C.creamDeep },
  anonRow: { flexDirection: "row", alignItems: "center", marginBottom: 8 },
  anonLabel: { fontSize: 12, color: C.textMid, marginLeft: 8 },
  inputRow: { flexDirection: "row", gap: 10, alignItems: "flex-end" },
  input: { flex: 1, backgroundColor: C.cream, borderWidth: 1.5, borderColor: C.creamDeep, borderRadius: 24, paddingHorizontal: 16, paddingVertical: 11, fontSize: 14, color: C.text, maxHeight: 100 },
  sendBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: C.coral, alignItems: "center", justifyContent: "center" },
});
