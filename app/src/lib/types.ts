export interface Prediction {
  id: string;
  name: string;
  createdAt: string;
  // Step 1: Size & Arrival
  length: number; // inches
  weight: { lbs: number; oz: number };
  birthDate: string; // YYYY-MM-DD
  birthTime: string; // HH:MM
  // Step 2: Appearance
  eyeColor: string;
  hairColor: string;
  hairAtBirth: string;
  hairTexture: string;
  rosyCheeks: boolean;
  // Step 3: Bonus
  temperament: string;
  resembles: string; // "Mom" | "Dad" | "Both"
  dimples: boolean;
  zodiac: string;
  nickname: string;
  standoutFeature: string;
}

export type PartialPrediction = Partial<Prediction> & { name?: string };
