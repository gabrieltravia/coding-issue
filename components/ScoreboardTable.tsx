"use client";

import { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeadCell,
  TableRow,
  Spinner, // Aggiungiamo uno spinner di caricamento
} from "flowbite-react";
import { getLeaderboard, PlayerScore } from "@/lib/firestoreFunctions"; // Importa la tua funzione

export function ScoreboardTable() {
  const [scores, setScores] = useState<PlayerScore[]>([]);
  const [loading, setLoading] = useState(true);

  // Scarica i dati quando il componente viene caricato
  useEffect(() => {
    const fetchScores = async () => {
      const data = await getLeaderboard();
      setScores(data);
      setLoading(false);
    };

    fetchScores();
  }, []);

  if (loading) {
    return (
      <div className="mt-10 text-center">
        <Spinner aria-label="Loading" />
      </div>
    );
  }

  return (
    <div className="mt-8 overflow-x-auto">
      <Table className="min-w-full bg-transparent dark:bg-transparent">
        <TableHead className="text-gray-400">
          <TableRow className="border-b border-gray-800 bg-transparent dark:bg-transparent">
            <TableHeadCell className="w-px bg-gray-50 whitespace-nowrap dark:bg-[#1A1A1C]">
              Rank
            </TableHeadCell>
            <TableHeadCell className="w-full bg-gray-50 dark:bg-[#1A1A1C]">
              Player
            </TableHeadCell>
            <TableHeadCell className="bg-gray-50 text-right whitespace-nowrap dark:bg-[#1A1A1C]">
              Score
            </TableHeadCell>
          </TableRow>
        </TableHead>

        <TableBody className="divide-y divide-gray-800">
          {scores.map((entry, index) => (
            <TableRow
              key={entry.id || index}
              className="bg-white dark:border-gray-700 dark:bg-[#121214]"
            >
              {/* RANK: Indice + 1 (perché l'array parte da 0) */}
              <TableCell className="font-medium whitespace-nowrap text-gray-900 dark:text-white">
                #{index + 1}
              </TableCell>

              {/* PLAYER */}
              {/* Evidenziamo il primo in classifica */}
              <TableCell
                className={`font-medium ${index === 0 ? "font-bold text-cyan-500" : "text-gray-300"}`}
              >
                {entry.player}
              </TableCell>

              {/* SCORE */}
              <TableCell className="text-right">{entry.score}</TableCell>
            </TableRow>
          ))}

          {/* Se non ci sono punteggi */}
          {scores.length === 0 && (
            <TableRow className="bg-transparent">
              <TableCell colSpan={3} className="py-4 text-center text-gray-500">
                No scores yet. Be the first!
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
