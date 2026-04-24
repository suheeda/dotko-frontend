import { initializeApp } from 'firebase/app';
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  query,
  where,
  orderBy,
  limit,
} from 'firebase/firestore';

const firebaseConfig = {
  apiKey:            "YOUR_API_KEY",
  authDomain:        "YOUR_PROJECT.firebaseapp.com",
  projectId:         "YOUR_PROJECT_ID",
  storageBucket:     "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId:             "YOUR_APP_ID",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

// ─── MOCK AUTH (no Firebase Auth dependency) ──────────────────────────────────

export function signUp(email, password) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const user = { email, uid: `uid_${Date.now()}` };
      localStorage.setItem('user', JSON.stringify(user));
      localStorage.removeItem('gst_search_count');
      resolve(user);
    }, 600);
  });
}

export function logIn(email, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!email || !password) {
        reject(new Error('Email and password are required.'));
        return;
      }
      const user = { email, uid: `uid_${Date.now()}` };
      localStorage.setItem('user', JSON.stringify(user));
      localStorage.removeItem('gst_search_count');
      resolve(user);
    }, 600);
  });
}

export function logOut() {
  return new Promise((resolve) => {
    localStorage.removeItem('user');
    localStorage.removeItem('gst_search_count');
    resolve();
  });
}

export function onAuthChanged(callback) {
  const user = localStorage.getItem('user');
  callback(user ? JSON.parse(user) : null);
  return () => {};
}

// ─── Firestore helpers (kept for future Firebase integration) ─────────────────

export async function saveTrade(gst, tradeData) {
  try {
    await addDoc(collection(db, 'trades'), { gst, ...tradeData, createdAt: new Date() });
  } catch (err) {
    console.warn('saveTrade (Firestore offline):', err.message);
  }
}

export async function getTradesByGST(gst) {
  try {
    const q    = query(collection(db, 'trades'), where('gst', '==', gst));
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  } catch (err) {
    console.warn('getTradesByGST (Firestore offline):', err.message);
    return [];
  }
}

export async function getRecentSearches(n = 5) {
  try {
    const q    = query(collection(db, 'searches'), orderBy('createdAt', 'desc'), limit(n));
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  } catch (err) {
    console.warn('getRecentSearches (Firestore offline):', err.message);
    return [];
  }
}

export async function logSearch(gst, businessName) {
  try {
    await addDoc(collection(db, 'searches'), { gst, businessName, createdAt: new Date() });
  } catch (err) {
    console.warn('logSearch (Firestore offline):', err.message);
  }
}