# SheSupport – Deployment Guide
## Supporting Her, Empowering Us 🌷

---

## 🚀 QUICK DEPLOY OPTIONS

### Option 1: Netlify (Easiest – Free)
1. Go to https://netlify.com → Sign up free
2. Drag & drop the entire `shesupport/` folder onto the Netlify dashboard
3. Your app is LIVE in 30 seconds ✅
4. Custom domain available (e.g. shesupport.netlify.app)

### Option 2: Vercel (Also Free)
1. Go to https://vercel.com → Sign up
2. Click "Add New" → drag & drop folder
3. Live instantly ✅

### Option 3: GitHub Pages (Free)
1. Create a GitHub account at github.com
2. Create a new repository called "shesupport"
3. Upload all files
4. Go to Settings → Pages → Enable from main branch
5. Your URL: https://yourusername.github.io/shesupport

---

## 🔥 CONNECT REAL FIREBASE (Make it fully live)

### Step 1: Create Firebase Project
1. Go to https://console.firebase.google.com
2. Click "Add Project" → name it "SheSupport"
3. Enable Google Analytics (optional)

### Step 2: Enable Services
- Authentication → Sign-in method → Enable Email/Password + Phone
- Firestore Database → Create database → Start in test mode
- Storage → Get started

### Step 3: Get Config
In Firebase Console → Project Settings → Your apps → Add Web App
Copy your firebaseConfig object.

### Step 4: Add Firebase to index.html
Add before </body>:
```html
<script type="module">
  import { initializeApp } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-app.js";
  import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-auth.js";
  import { getFirestore, collection, addDoc, onSnapshot, query, orderBy } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-firestore.js";

  const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
  };

  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);

  // Real login
  window.firebaseLogin = async (email, password) => {
    return await signInWithEmailAndPassword(auth, email, password);
  };

  // Real signup
  window.firebaseSignup = async (email, password) => {
    return await createUserWithEmailAndPassword(auth, email, password);
  };

  // Real chat send
  window.firebaseSendMsg = async (circleId, text, username) => {
    await addDoc(collection(db, 'circles', circleId, 'messages'), {
      text, username, createdAt: new Date(), userId: auth.currentUser?.uid
    });
  };

  // Real chat listen
  window.firebaseListen = (circleId, callback) => {
    const q = query(collection(db, 'circles', circleId, 'messages'), orderBy('createdAt'));
    return onSnapshot(q, (snap) => {
      const msgs = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      callback(msgs);
    });
  };
</script>
```

---

## 📁 FILE STRUCTURE
```
shesupport/
├── index.html          ← Main app (single page)
├── css/
│   └── style.css       ← All styles
├── js/
│   └── app.js          ← All logic
├── assets/
│   └── logo.png        ← Your SheSupport logo
└── DEPLOYMENT.md       ← This file
```

---

## 📱 MAKE IT A MOBILE APP (PWA)
Add to index.html <head>:
```html
<link rel="manifest" href="manifest.json">
<meta name="theme-color" content="#FF8A80">
```

Create manifest.json:
```json
{
  "name": "SheSupport",
  "short_name": "SheSupport",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#FFF5E4",
  "theme_color": "#FF8A80",
  "icons": [{ "src": "assets/logo.png", "sizes": "512x512", "type": "image/png" }]
}
```

This lets users "Add to Home Screen" on iPhone and Android — works like a real app! 📱

---

## 💰 COSTS
- Hosting (Netlify/Vercel): FREE
- Firebase Spark plan: FREE (up to 50k reads/day, 20k writes/day)
- Custom domain: ~$10/year (optional)
- Total to launch: $0 🎉

---

Made with 💕 for SheSupport
