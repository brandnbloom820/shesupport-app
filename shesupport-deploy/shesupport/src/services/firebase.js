// src/services/firebase.js
// ─────────────────────────────────────────────────────────────
// Replace the values below with your own Firebase project config
// (Settings → Your apps → SDK setup and configuration)
// ─────────────────────────────────────────────────────────────
import { initializeApp } from "firebase/app";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  PhoneAuthProvider,
  signInWithPhoneNumber,
  RecaptchaVerifier,
} from "firebase/auth";
import {
  getFirestore,
  collection,
  doc,
  setDoc,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  onSnapshot,
  serverTimestamp,
  getDocs,
} from "firebase/firestore";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

// ─── Auth ──────────────────────────────────────────────────────
export const registerUser = (email, password) =>
  createUserWithEmailAndPassword(auth, email, password);

export const loginUser = (email, password) =>
  signInWithEmailAndPassword(auth, email, password);

export const logoutUser = () => signOut(auth);

export const onAuthChange = (callback) => onAuthStateChanged(auth, callback);

// Phone OTP (web uses invisible recaptcha)
export const setupRecaptcha = (elementId) => {
  window.recaptchaVerifier = new RecaptchaVerifier(auth, elementId, {
    size: "invisible",
  });
};

export const sendOtp = (phoneNumber) => {
  const appVerifier = window.recaptchaVerifier;
  return signInWithPhoneNumber(auth, phoneNumber, appVerifier);
};

// ─── Users ────────────────────────────────────────────────────
export const createUserProfile = async (uid, data) => {
  await setDoc(doc(db, "users", uid), {
    ...data,
    createdAt: serverTimestamp(),
  });
};

export const getUserProfile = async (uid) => {
  const snap = await getDoc(doc(db, "users", uid));
  return snap.exists() ? snap.data() : null;
};

export const updateUserProfile = async (uid, data) => {
  await updateDoc(doc(db, "users", uid), data);
};

// ─── Circles ─────────────────────────────────────────────────
export const getCircles = (callback) => {
  const q = query(collection(db, "circles"), orderBy("name"));
  return onSnapshot(q, (snap) =>
    callback(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
  );
};

export const joinCircle = async (circleId, userId) => {
  await updateDoc(doc(db, "circles", circleId), {
    members: arrayUnion(userId),
  });
};

// ─── Messages ────────────────────────────────────────────────
export const sendMessage = async (circleId, { text, userId, username }) => {
  await addDoc(collection(db, "circles", circleId, "messages"), {
    text,
    userId,
    username,
    createdAt: serverTimestamp(),
  });
};

export const subscribeToMessages = (circleId, callback) => {
  const q = query(
    collection(db, "circles", circleId, "messages"),
    orderBy("createdAt", "asc")
  );
  return onSnapshot(q, (snap) =>
    callback(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
  );
};

// ─── Resources ───────────────────────────────────────────────
export const getResources = (callback) => {
  const q = query(
    collection(db, "resources"),
    orderBy("createdAt", "desc")
  );
  return onSnapshot(q, (snap) =>
    callback(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
  );
};

export const createResource = async (data, imageFile) => {
  let imageUrl = null;
  if (imageFile) {
    const storageRef = ref(storage, `resources/${Date.now()}_${imageFile.name}`);
    await uploadBytes(storageRef, imageFile);
    imageUrl = await getDownloadURL(storageRef);
  }
  return addDoc(collection(db, "resources"), {
    ...data,
    imageUrl,
    createdAt: serverTimestamp(),
  });
};

// ─── Mood Logs ───────────────────────────────────────────────
export const saveMoodLog = async (userId, data) => {
  return addDoc(collection(db, "mood_logs"), {
    userId,
    ...data,
    createdAt: serverTimestamp(),
  });
};

export const getMoodLogs = async (userId) => {
  const q = query(
    collection(db, "mood_logs"),
    where("userId", "==", userId),
    orderBy("createdAt", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

// ─── Direct Messages ─────────────────────────────────────────
export const sendDirectMessage = async (chatId, { text, userId, username }) => {
  await addDoc(collection(db, "direct_messages", chatId, "messages"), {
    text,
    userId,
    username,
    createdAt: serverTimestamp(),
  });
};

export const subscribeToDMs = (chatId, callback) => {
  const q = query(
    collection(db, "direct_messages", chatId, "messages"),
    orderBy("createdAt", "asc")
  );
  return onSnapshot(q, (snap) =>
    callback(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
  );
};
