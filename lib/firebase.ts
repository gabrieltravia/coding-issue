// lib/firebase.ts
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Trovi questi dati nella Firebase Console -> Project Settings -> General -> "Your apps"
const firebaseConfig = {
  apiKey: "AIzaSyAN_sLNbTn-dM8VnmSVfobdr67pBIEMwQI",

  authDomain: "coding-issue-ranking.firebaseapp.com",

  projectId: "coding-issue-ranking",

  storageBucket: "coding-issue-ranking.firebasestorage.app",

  messagingSenderId: "190403438338",

  appId: "1:190403438338:web:a28a223eac69d83ca5041b",
};

// Inizializza Firebase
const app = initializeApp(firebaseConfig);
// Inizializza Firestore (il database)
export const db = getFirestore(app);
