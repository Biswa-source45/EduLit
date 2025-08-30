// src/firebase/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyAH_k6tf8UWxtngF7CShhq3ur8Vc6x7JQk",
  authDomain: "edulit-97a95.firebaseapp.com",
  projectId: "edulit-97a95",
  storageBucket: "edulit-97a95.firebasestorage.app",
  messagingSenderId: "700907791068",
  appId: "1:700907791068:web:ffc9b008482ce55c288a19",
  measurementId: "G-042227ET2H",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// ✅ Initialize Firestore & Auth
export const db = getFirestore(app);
export const auth = getAuth(app);
