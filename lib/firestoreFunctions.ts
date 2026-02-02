// lib/firestoreFunctions.ts
import { db } from "./firebase";
import {
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  limit,
} from "firebase/firestore";

// Definizione del tipo di dato
export interface PlayerScore {
  id?: string; // ID del documento Firebase
  player: string;
  score: number;
}

// 1. Funzione per aggiungere un punteggio
export const addScore = async (player: string, score: number) => {
  try {
    const docRef = await addDoc(collection(db, "scores"), {
      player: player,
      score: score,
      timestamp: new Date(), // Utile per sapere quando è stato fatto
    });
    console.log("Document written with ID: ", docRef.id);
  } catch (e) {
    console.error("Error adding document: ", e);
  }
};

// 2. Funzione per ottenere la classifica (Top 10)
export const getLeaderboard = async (): Promise<PlayerScore[]> => {
  const scoresCol = collection(db, "scores");
  // Ordina per 'score' decrescente (dal più alto al più basso) e prendine 10
  const q = query(scoresCol, orderBy("score", "desc"), limit(10));

  const querySnapshot = await getDocs(q);
  const scores: PlayerScore[] = [];

  querySnapshot.forEach((doc) => {
    scores.push({ id: doc.id, ...doc.data() } as PlayerScore);
  });

  return scores;
};
