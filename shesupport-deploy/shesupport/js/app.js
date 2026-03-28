/* ═══════════════════════════════════════════
   SheSupport – app.js
   All UI logic, state, navigation, chat
   ═══════════════════════════════════════════ */

// ── State ──────────────────────────────────
const STATE = {
  user: null,
  anon: false,
  currentTab: 'home',
  currentCircle: null,
  breathInterval: null,
  breathCount: 0,
};

const MOCK_MESSAGES = {
  'new-moms': [
    { id: 1, username: 'SunflowerMama', text: "Anyone else's baby refusing sleep? 😭 It's 2am and I'm losing it", time: '2:14 AM', mine: false },
    { id: 2, username: 'You', text: "Yes!! My little one does the same. Try the 5 S's — it helped us!", time: '2:16 AM', mine: true },
    { id: 3, username: 'RoseBud_Mom', text: 'Hang in there both of you 💕 This phase passes, I promise', time: '2:17 AM', mine: false },
  ],
  'single-moms': [
    { id: 1, username: 'BraveHeart_K', text: 'Just got through my first week alone with twins. I DID IT 🎉', time: 'Yesterday', mine: false },
    { id: 2, username: 'You', text: "That's incredible!! You're amazing 💪", time: 'Yesterday', mine: true },
  ],
  'mental-health': [
    { id: 1, username: 'Anonymous_Lily', text: 'Some days feel impossible. Is it okay to say that here?', time: '1 hour ago', mine: false },
    { id: 2, username: 'SupportMod', text: 'Always. This is your safe space. We hear you 🤍', time: '1 hour ago', mine: false },
  ],
};

// Live messages store (session)
const liveMessages = JSON.parse(JSON.stringify(MOCK_MESSAGES));

// ── Auth ────────────────────────────────────
function switchTab(mode) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  event.target.classList.add('active');
  const extras = document.getElementById('signup-extras');
  const btn = document.getElementById('auth-btn');
  if (mode === 'signup') {
    extras.style.display = 'block';
    btn.textContent = 'Begin My Journey 🌸';
  } else {
    extras.style.display = 'none';
    btn.textContent = 'Welcome Back 🤍';
  }
}

function doLogin() {
  const email = document.getElementById('auth-email').value.trim();
  const isAnon = document.getElementById('anon-check')?.checked;
  const name = document.getElementById('signup-name')?.value.trim() || 'Priya M.';
  STATE.user = { email: email || 'mama@shesupport.app', name: isAnon ? 'Anonymous Mama 🎭' : name };
  STATE.anon = isAnon;
  document.getElementById('profile-name').textContent = STATE.user.name;
  document.getElementById('screen-auth').style.display = 'none';
  document.getElementById('screen-app').style.display = 'flex';
  document.getElementById('screen-app').style.flexDirection = 'column';
  navigate('home');
}

function doLogout() {
  STATE.user = null;
  document.getElementById('screen-app').style.display = 'none';
  document.getElementById('screen-auth').style.display = 'block';
  document.getElementById('screen-auth').classList.add('active');
}

// ── Navigation ──────────────────────────────
function navigate(view) {
  // Hide all views
  document.querySelectorAll('.view').forEach(v => {
    v.classList.remove('active-view');
    v.style.display = 'none';
  });

  // Update tab bar
  document.querySelectorAll('.tab-item').forEach(t => t.classList.remove('active'));
  const tabMap = { home: 'home', circles: 'circles', chat: 'circles', share: 'share', profile: 'profile', calm: null, emergency: null };
  const tabKey = tabMap[view];
  if (tabKey) {
    const tabEl = document.getElementById('tab-' + tabKey);
    if (tabEl) tabEl.classList.add('active');
  }

  // Show target view
  const target = document.getElementById('view-' + view);
  if (target) {
    target.style.display = 'block';
    target.classList.add('active-view');
  }

  STATE.currentTab = view;

  // Scroll to top
  const main = document.getElementById('main-content');
  if (main) main.scrollTop = 0;
}

// ── Chat ────────────────────────────────────
function openChat(id, name, icon, members) {
  STATE.currentCircle = { id, name, icon, members };
  document.getElementById('chat-name').textContent = name;
  document.getElementById('chat-meta').textContent = `${members} moms • Real-time chat`;
  document.getElementById('chat-icon').textContent = icon;
  renderMessages(id);
  navigate('chat');
}

function renderMessages(circleId) {
  const container = document.getElementById('chat-messages');
  const msgs = liveMessages[circleId] || [];
  container.innerHTML = '';
  msgs.forEach(m => container.appendChild(buildBubble(m)));
  container.scrollTop = container.scrollHeight;
}

function buildBubble(m) {
  const wrap = document.createElement('div');
  wrap.className = 'msg-wrap' + (m.mine ? ' mine' : '');

  const inner = document.createElement('div');
  inner.className = 'msg-inner';

  if (!m.mine) {
    const uname = document.createElement('div');
    uname.className = 'msg-username';
    uname.textContent = m.username;
    inner.appendChild(uname);
  }

  const bubble = document.createElement('div');
  bubble.className = 'msg-bubble';
  bubble.textContent = m.text;
  inner.appendChild(bubble);

  const time = document.createElement('div');
  time.className = 'msg-time';
  time.textContent = m.time;
  inner.appendChild(time);

  wrap.appendChild(inner);
  return wrap;
}

function sendMsg() {
  const input = document.getElementById('chat-input');
  const isAnon = document.getElementById('chat-anon').checked;
  const text = input.value.trim();
  if (!text || !STATE.currentCircle) return;

  const now = new Date();
  const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const msg = {
    id: Date.now(),
    username: isAnon ? 'Anonymous 🎭' : (STATE.user?.name || 'You'),
    text,
    time,
    mine: true,
  };

  if (!liveMessages[STATE.currentCircle.id]) liveMessages[STATE.currentCircle.id] = [];
  liveMessages[STATE.currentCircle.id].push(msg);

  const container = document.getElementById('chat-messages');
  container.appendChild(buildBubble(msg));
  container.scrollTop = container.scrollHeight;
  input.value = '';

  // Simulate reply after 2s
  setTimeout(() => simulateReply(STATE.currentCircle.id), 2000 + Math.random() * 2000);
}

const autoReplies = [
  'You are not alone 🤍',
  'That happened to me too! Sending love 💕',
  'Thank you for sharing this with us 🌸',
  'Big hugs, mama 🫂',
  'We\'re all here for you 💜',
  'This community is so special. You belong here 🌷',
];

function simulateReply(circleId) {
  if (circleId !== STATE.currentCircle?.id) return;
  const names = ['SunflowerMama', 'RoseBud_Mom', 'BraveHeart_K', 'Anonymous 🎭', 'SupportMod'];
  const msg = {
    id: Date.now(),
    username: names[Math.floor(Math.random() * names.length)],
    text: autoReplies[Math.floor(Math.random() * autoReplies.length)],
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    mine: false,
  };
  liveMessages[circleId].push(msg);
  const container = document.getElementById('chat-messages');
  container.appendChild(buildBubble(msg));
  container.scrollTop = container.scrollHeight;
}

// ── Share ───────────────────────────────────
function showPostForm() {
  document.getElementById('share-feed').style.display = 'none';
  document.getElementById('share-form').style.display = 'block';
}
function hidePostForm() {
  document.getElementById('share-form').style.display = 'none';
  document.getElementById('share-feed').style.display = 'block';
}
function setType(el, type) {
  document.querySelectorAll('.type-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
}

// ── Calm Mind ──────────────────────────────
function selectMood(mood) {
  if (mood === 'okay') {
    showCalmStep('okay');
  } else {
    showCalmStep('options');
  }
}

function resetCalm() {
  showCalmStep('mood');
}

function showCalmStep(step) {
  document.querySelectorAll('.calm-step').forEach(s => s.style.display = 'none');
  const el = document.getElementById('calm-' + step);
  if (el) el.style.display = 'block';

  if (step === 'breath') {
    resetBreath();
  }
}

function resetBreath() {
  clearInterval(STATE.breathInterval);
  STATE.breathCount = 0;
  const ring = document.getElementById('breath-ring');
  const label = document.getElementById('breath-label');
  const countEl = document.getElementById('breath-count');
  const startBtn = document.getElementById('breath-start-btn');
  const doneEl = document.getElementById('breath-done');
  if (ring) { ring.className = 'breath-ring'; ring.style.width = ''; ring.style.height = ''; }
  if (label) label.textContent = 'Ready';
  if (countEl) countEl.textContent = '';
  if (startBtn) startBtn.style.display = 'inline-block';
  if (doneEl) doneEl.style.display = 'none';
}

function startBreath() {
  document.getElementById('breath-start-btn').style.display = 'none';
  const ring = document.getElementById('breath-ring');
  const label = document.getElementById('breath-label');
  const countEl = document.getElementById('breath-count');
  const doneEl = document.getElementById('breath-done');

  let phase = 'inhale';
  let cycleCount = 0;
  const totalCycles = 4;

  function runPhase() {
    ring.classList.remove('inhale', 'exhale');
    void ring.offsetWidth; // force reflow
    if (phase === 'inhale') {
      ring.classList.add('inhale');
      label.textContent = 'Inhale';
    } else {
      ring.classList.add('exhale');
      label.textContent = 'Exhale';
    }
    if (phase === 'exhale') {
      cycleCount++;
      countEl.textContent = `Breath ${cycleCount} of ${totalCycles}`;
    }
    if (cycleCount >= totalCycles && phase === 'exhale') {
      clearInterval(STATE.breathInterval);
      setTimeout(() => {
        ring.classList.remove('inhale', 'exhale');
        label.textContent = '✨';
        countEl.textContent = '';
        doneEl.style.display = 'block';
      }, 4100);
      return;
    }
    phase = phase === 'inhale' ? 'exhale' : 'inhale';
    STATE.breathInterval = setTimeout(runPhase, 4000);
  }

  runPhase();
}

function saveJournal() {
  const text = document.getElementById('journal-text').value;
  if (!text.trim()) return;
  // In production: save to Firebase mood_logs collection
  document.getElementById('journal-save-btn').style.display = 'none';
  document.getElementById('journal-saved').style.display = 'block';
}

// ── Profile ─────────────────────────────────
function toggleAnon() {
  STATE.anon = !STATE.anon;
  const toggle = document.getElementById('anon-toggle');
  toggle.classList.toggle('on', STATE.anon);
  if (STATE.user) {
    document.getElementById('profile-name').textContent = STATE.anon ? 'Anonymous Mama 🎭' : (STATE.user.name || 'Priya M.');
  }
}

// ── Anon check toggle in signup ──────────────
document.getElementById('anon-check')?.addEventListener('change', function () {
  document.getElementById('name-field').style.display = this.checked ? 'none' : 'block';
});

// ── Init ─────────────────────────────────────
window.addEventListener('DOMContentLoaded', () => {
  // Start on auth screen — already set in HTML
  // Soft pulse notification every 30s
  setInterval(() => {
    const bar = document.querySelector('.notif-bar');
    if (bar) {
      const msgs = [
        '🤍 You are not alone — <strong>316 moms</strong> are here with you right now',
        '🌸 "Take it one breath at a time, mama." — A gentle reminder',
        '💜 Someone just joined the Mental Health circle. You\'re not the only one.',
        '🌙 Remember to drink some water today. You matter too. 💧',
      ];
      bar.innerHTML = `<span>${msgs[Math.floor(Math.random() * msgs.length)]}</span>`;
    }
  }, 30000);
});
