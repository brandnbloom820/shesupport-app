# 🌷 SheSupport – Complete Setup Guide

## What You'll Have After This

- ✅ Real mobile app (iOS + Android) via Expo
- ✅ Real web app (runs in browser)
- ✅ Firebase Auth (email + phone OTP)
- ✅ Real-time chat via Firestore
- ✅ Resource sharing with image uploads
- ✅ Mood journal saved to cloud
- ✅ Emergency call buttons

---

## Step 1 — Prerequisites (install once)

```bash
# Install Node.js from https://nodejs.org  (LTS version)

# Install Expo CLI globally
npm install -g expo-cli eas-cli

# Install Expo Go on your phone
# iOS:  https://apps.apple.com/app/expo-go/id982107779
# Android: https://play.google.com/store/apps/details?id=host.exp.exponent
```

---

## Step 2 — Create Firebase Project

1. Go to **https://console.firebase.google.com**
2. Click **"Add project"** → Name it `SheSupport` → Continue
3. Disable Google Analytics (optional) → **Create project**

### Enable Authentication
- Left sidebar → **Authentication** → **Get started**
- **Sign-in method** tab → Enable:
  - ✅ **Email/Password**
  - ✅ **Phone** (requires adding your test phone number for dev)

### Enable Firestore
- Left sidebar → **Firestore Database** → **Create database**
- Choose **"Start in test mode"** (we'll add real rules later)
- Pick the region closest to you → **Done**

### Enable Storage
- Left sidebar → **Storage** → **Get started**
- Start in test mode → **Done**

### Get Your Config
- Click the ⚙️ gear → **Project settings**
- Scroll to **"Your apps"** → click **`</>`** (Web)
- Register app name: `SheSupport Web`
- Copy the `firebaseConfig` object — you'll paste it in the next step

---

## Step 3 — Set Up the Project

```bash
# Clone or create the project folder
npx create-expo-app SheSupport
cd SheSupport

# Copy all the files from the zip into this folder
# (replace the default App.js and add the /src folder)

# Install all dependencies
npm install

# Install additional packages
npm install firebase \
  @react-navigation/native \
  @react-navigation/bottom-tabs \
  @react-navigation/native-stack \
  react-native-screens \
  react-native-safe-area-context \
  expo-image-picker \
  expo-notifications \
  expo-linking
```

---

## Step 4 — Add Your Firebase Config

Open `src/services/firebase.js` and replace the placeholder values:

```js
const firebaseConfig = {
  apiKey: "AIzaSy...",              // ← paste yours
  authDomain: "shesupport.firebaseapp.com",
  projectId: "shesupport",
  storageBucket: "shesupport.appspot.com",
  messagingSenderId: "12345678",
  appId: "1:12345678:web:abcdef",
};
```

---

## Step 5 — Apply Security Rules

### Firestore Rules
- Firebase Console → **Firestore** → **Rules** tab
- Paste the contents of `firestore.rules` → **Publish**

### Storage Rules
- Firebase Console → **Storage** → **Rules** tab
- Paste the contents of `storage.rules` → **Publish**

---

## Step 6 — Seed the Circles

```bash
# Download serviceAccountKey.json:
# Firebase Console → Settings → Service accounts → Generate new private key
# Save it as serviceAccountKey.json in the project root (never commit this!)

npm install firebase-admin
node scripts/seedFirestore.js
```

You should see:
```
✅ Created circle: New Moms
✅ Created circle: Single Moms
✅ Created circle: Mental Health
🌷 Firestore seeded! SheSupport is ready.
```

---

## Step 7 — Run the App

### On Your Phone (fastest)
```bash
npx expo start
```
- Scan the QR code with **Expo Go** (Android) or the **Camera app** (iOS)
- The app loads live on your phone!

### In Browser (web)
```bash
npx expo start --web
```
- Opens at `http://localhost:19006`

### iOS Simulator (Mac only)
```bash
npx expo start --ios
```

### Android Emulator
```bash
npx expo start --android
```

---

## Step 8 — Publishing to App Stores

```bash
# Login to Expo
eas login

# Configure builds
eas build:configure

# Build for iOS (requires Apple Developer account $99/yr)
eas build --platform ios

# Build for Android (requires Google Play account $25 one-time)
eas build --platform android

# Submit to stores
eas submit --platform ios
eas submit --platform android
```

---

## Folder Structure

```
SheSupport/
├── App.js                        ← root entry point
├── app.json                      ← Expo config
├── package.json
├── firestore.rules               ← paste into Firebase Console
├── storage.rules                 ← paste into Firebase Console
├── scripts/
│   └── seedFirestore.js          ← run once to create circles
└── src/
    ├── context/
    │   └── AuthContext.js        ← global auth state
    ├── navigation/
    │   └── BottomTabs.js         ← tab + stack navigation
    ├── screens/
    │   ├── AuthScreen.js         ← login / signup
    │   ├── HomeScreen.js         ← dashboard
    │   ├── CirclesScreen.js      ← list of circles
    │   ├── ChatScreen.js         ← real-time group chat
    │   ├── ShareScreen.js        ← resource sharing
    │   ├── CalmMindScreen.js     ← breathing + journal
    │   ├── EmergencyScreen.js    ← helpline buttons
    │   └── ProfileScreen.js      ← user profile + settings
    ├── services/
    │   └── firebase.js           ← all Firebase functions
    └── utils/
        └── theme.js              ← colors + fonts
```

---

## Common Issues & Fixes

| Problem | Fix |
|---|---|
| `Cannot find module 'firebase'` | Run `npm install firebase` |
| Phone OTP not working in dev | Add test number in Firebase Console → Auth → Phone → Test phone numbers |
| Images not uploading | Check Storage rules are published and not in test expiry |
| App crashes on launch | Check `firebaseConfig` values are correct, no typos |
| Web build fails | Run `npx expo install react-native-web react-dom @expo/webpack-config` |

---

## What's Next (Future Features)

- 🧑‍⚕️ **Verified counselors** — add a `counselors` collection + booking flow
- 🏠 **Safe housing listings** — extend the resources screen
- 📍 **Location-based groups** — use `expo-location` + geoqueries in Firestore
- 🎙 **Voice journaling** — `expo-av` for audio recording → Firebase Storage
- 🤖 **AI companion** — wire up Anthropic Claude API for empathetic chat
- 🔔 **Push notifications** — already scaffolded with `expo-notifications`

---

*Made with 💕 for moms everywhere.*
