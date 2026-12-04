// lib/firebase.ts
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Trovi questi dati nella Firebase Console -> Project Settings -> General -> "Your apps"
const firebaseConfig = {
  apiKey: "volevi",

  authDomain: "non",

  projectId: "te",

  storageBucket: "li",

  messagingSenderId: "do",

  appId: "scusa",
};

// Inizializza Firebase
const app = initializeApp(firebaseConfig);
// Inizializza Firestore (il database)
export const db = getFirestore(app);
