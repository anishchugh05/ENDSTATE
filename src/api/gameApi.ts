/**
 * Game API layer — swap BASE_URL to your backend when ready.
 * All endpoints return typed data matching the game types.
 */

import type { Difficulty, LeaderboardEntry } from "@/types/game";

const BASE_URL = "/api"; // TODO: point to your backend

export async function fetchPuzzle(dayKey: string, difficulty: Difficulty) {
  const res = await fetch(
    `${BASE_URL}/puzzle?dayKey=${dayKey}&difficulty=${difficulty}`
  );
  if (!res.ok) {
    const errorDetails = await res.text();
    throw new Error(`Failed to fetch puzzle: ${res.status} ${res.statusText} - ${errorDetails}`);
  }
  return res.json();
}

export async function startRun(difficulty: Difficulty) {
  const res = await fetch(`${BASE_URL}/run/start`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ difficulty }),
  });
  if (!res.ok) throw new Error("Failed to start run");
  return res.json();
}

export async function sendMove(
  difficulty: Difficulty,
  from: string,
  to: string
) {
  const res = await fetch(`${BASE_URL}/run/move`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ difficulty, from, to }),
  });
  if (!res.ok) throw new Error("Failed to send move");
  return res.json();
}

export async function sendSacrifice(difficulty: Difficulty, cellId: string) {
  const res = await fetch(`${BASE_URL}/run/sacrifice`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ difficulty, cellId }),
  });
  if (!res.ok) throw new Error("Failed to sacrifice");
  return res.json();
}

export async function submitScore(difficulty: Difficulty) {
  const res = await fetch(`${BASE_URL}/run/submit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ difficulty }),
  });
  if (!res.ok) throw new Error("Failed to submit");
  return res.json();
}

export async function fetchLeaderboard(
  dayKey: string,
  difficulty: Difficulty
): Promise<LeaderboardEntry[]> {
  const res = await fetch(
    `${BASE_URL}/leaderboard?dayKey=${dayKey}&difficulty=${difficulty}`
  );
  if (!res.ok) throw new Error("Failed to fetch leaderboard");
  return res.json();
}
