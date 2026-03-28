// scripts/seedFirestore.js
// Run once: node scripts/seedFirestore.js
// Requires: npm install firebase-admin

const admin = require("firebase-admin");
const serviceAccount = require("../serviceAccountKey.json"); // download from Firebase Console

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();

async function seed() {
  const circles = [
    { id: "new-moms",     name: "New Moms",     emoji: "🌸", color: "#FF8A80", desc: "For moms with babies 0–12 months", members: 0 },
    { id: "single-moms",  name: "Single Moms",  emoji: "💪", color: "#6EC6CA", desc: "You are stronger than you know",    members: 0 },
    { id: "mental-health",name: "Mental Health", emoji: "🧠", color: "#C3AED6", desc: "Safe space to talk & heal",          members: 0 },
  ];

  for (const c of circles) {
    const { id, ...data } = c;
    await db.collection("circles").doc(id).set(data);
    console.log(`✅ Created circle: ${c.name}`);
  }

  console.log("\n🌷 Firestore seeded! SheSupport is ready.");
  process.exit(0);
}

seed().catch(console.error);
