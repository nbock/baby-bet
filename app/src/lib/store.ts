"use client";

import { supabase } from "./supabase";
import { Prediction, PartialPrediction } from "./types";

const DRAFT_KEY = "littlepearl_draft";

// ── Supabase helpers ─────────────────────────────────────────────

/** Convert a Supabase row (snake_case) to a Prediction (camelCase). */
function rowToPrediction(row: Record<string, unknown>): Prediction {
  return {
    id: row.id as string,
    name: row.name as string,
    createdAt: row.created_at as string,
    length: Number(row.length),
    weight: { lbs: row.weight_lbs as number, oz: row.weight_oz as number },
    birthDate: row.birth_date as string,
    birthTime: row.birth_time as string,
    eyeColor: row.eye_color as string,
    hairColor: row.hair_color as string,
    hairAtBirth: row.hair_at_birth as string,
    hairTexture: row.hair_texture as string,
    rosyCheeks: row.rosy_cheeks as boolean,
    temperament: row.temperament as string,
    resembles: row.resembles as string,
    dimples: row.dimples as boolean,
    zodiac: row.zodiac as string,
    nickname: row.nickname as string,
    standoutFeature: row.standout_feature as string,
  };
}

/** Convert a Prediction (camelCase) to a Supabase row (snake_case). */
function predictionToRow(p: Prediction) {
  return {
    id: p.id,
    name: p.name,
    created_at: p.createdAt,
    length: p.length,
    weight_lbs: p.weight.lbs,
    weight_oz: p.weight.oz,
    birth_date: p.birthDate,
    birth_time: p.birthTime,
    eye_color: p.eyeColor,
    hair_color: p.hairColor,
    hair_at_birth: p.hairAtBirth,
    hair_texture: p.hairTexture,
    rosy_cheeks: p.rosyCheeks,
    temperament: p.temperament,
    resembles: p.resembles,
    dimples: p.dimples,
    zodiac: p.zodiac,
    nickname: p.nickname,
    standout_feature: p.standoutFeature,
  };
}

// ── Public API ────────────────────────────────────────────────────

/** Fetch all predictions from Supabase, ordered by creation date. */
export async function getAllPredictions(): Promise<Prediction[]> {
  const { data, error } = await supabase
    .from("predictions")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Failed to fetch predictions:", error);
    return [];
  }
  return (data ?? []).map(rowToPrediction);
}

/** Save a new prediction to Supabase. Also clears the local draft. */
export async function savePrediction(prediction: Prediction): Promise<void> {
  const { error } = await supabase
    .from("predictions")
    .insert(predictionToRow(prediction));

  if (error) {
    console.error("Failed to save prediction:", error);
    throw error;
  }
  clearDraft();
}

// ── Draft helpers (still localStorage — ephemeral per-session) ───

export function getDraft(): PartialPrediction {
  if (typeof window === "undefined") return {};
  const data = localStorage.getItem(DRAFT_KEY);
  return data ? JSON.parse(data) : {};
}

export function saveDraft(draft: PartialPrediction): void {
  localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
}

export function clearDraft(): void {
  localStorage.removeItem(DRAFT_KEY);
}

// ── Last submission (localStorage cache for the thank-you page) ──

export function getLastSubmission(): Prediction | null {
  if (typeof window === "undefined") return null;
  const data = localStorage.getItem("littlepearl_last");
  return data ? JSON.parse(data) : null;
}

export function saveLastSubmission(p: Prediction): void {
  localStorage.setItem("littlepearl_last", JSON.stringify(p));
}

// ── ID generation ────────────────────────────────────────────────

export function generateId(): string {
  return Math.random().toString(36).substring(2, 10) + Date.now().toString(36);
}
