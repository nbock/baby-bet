"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import StepIndicator from "@/components/StepIndicator";
import { getDraft, saveDraft, savePrediction, saveLastSubmission, generateId } from "@/lib/store";
import { Prediction } from "@/lib/types";

const zodiacSigns = [
  "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
  "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"
];

export default function Step3() {
  const router = useRouter();
  const [temperament, setTemperament] = useState("");
  const [resembles, setResembles] = useState("Both");
  const [dimples, setDimples] = useState(true);
  const [zodiac, setZodiac] = useState("Pisces");
  const [nickname, setNickname] = useState("");
  const [standoutFeature, setStandoutFeature] = useState("");
  const [draft, setDraftState] = useState(getDraft());

  useEffect(() => {
    const d = getDraft();
    setDraftState(d);
    if (d.temperament) setTemperament(d.temperament);
    if (d.resembles) setResembles(d.resembles);
    if (d.dimples !== undefined) setDimples(d.dimples);
    if (d.zodiac) setZodiac(d.zodiac);
    if (d.nickname) setNickname(d.nickname);
    if (d.standoutFeature) setStandoutFeature(d.standoutFeature);
  }, []);

  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    setSubmitting(true);
    const prediction: Prediction = {
      id: generateId(),
      name: draft.name || "Anonymous",
      createdAt: new Date().toISOString(),
      length: draft.length || 20,
      weight: draft.weight || { lbs: 7, oz: 4 },
      birthDate: draft.birthDate || "2025-03-15",
      birthTime: draft.birthTime || "14:30",
      eyeColor: draft.eyeColor || "Blue",
      hairColor: draft.hairColor || "Brown",
      hairAtBirth: draft.hairAtBirth || "Full Head",
      hairTexture: draft.hairTexture || "Straight",
      rosyCheeks: draft.rosyCheeks ?? true,
      temperament,
      resembles,
      dimples,
      zodiac,
      nickname,
      standoutFeature,
    };
    try {
      await savePrediction(prediction);
      saveLastSubmission(prediction);
      router.push("/thank-you");
    } catch (err) {
      console.error("Submit failed:", err);
      setSubmitting(false);
      alert("Something went wrong saving your prediction. Please try again!");
    }
  };

  const inputStyle: React.CSSProperties = {
    backgroundColor: "white",
    border: "1px solid #E8DFD0",
    borderRadius: "12px",
    padding: "10px 14px",
    width: "100%",
    fontSize: "15px",
    color: "#3A3A3A",
    outline: "none",
  };

  return (
    <div className="flex flex-col min-h-full" style={{ backgroundColor: "#FDF8F0" }}>
      <Header />
      <main className="flex-1 px-5 py-6">
        <div className="max-w-lg mx-auto">
          <button
            onClick={() => router.back()}
            className="text-sm mb-4 flex items-center gap-1 bg-transparent border-none cursor-pointer"
            style={{ color: "#6B8EAE" }}
          >
            ← Back
          </button>

          <StepIndicator current={3} total={3} />
          <h1 className="text-2xl font-bold mb-1" style={{ color: "#3A3A3A" }}>
            Bonus Predictions &amp; Review
          </h1>
          <p className="text-sm mb-6" style={{ color: "#7A7A7A" }}>
            Fun extras before you finalize! These are totally optional 🎀
          </p>

          {/* Bonus Bets Section */}
          <div className="mb-2">
            <h3 className="text-xs tracking-widest mb-4" style={{ color: "#7A7A7A" }}>
              🐚 BONUS BETS
            </h3>
          </div>

          {/* Temperament */}
          <div className="mb-5 p-4 rounded-xl" style={{ backgroundColor: "white", border: "1px solid #E8DFD0" }}>
            <label className="font-semibold text-sm mb-1 block">Temperament Guess</label>
            <p className="text-xs mb-2" style={{ color: "#7A7A7A" }}>
              What&apos;s your gut feeling about her personality?
            </p>
            <input
              type="text"
              placeholder="e.g. Calm and curious, Feisty little one"
              value={temperament}
              onChange={(e) => setTemperament(e.target.value)}
              style={inputStyle}
            />
          </div>

          {/* Who Will She Resemble */}
          <div className="mb-5 p-4 rounded-xl" style={{ backgroundColor: "white", border: "1px solid #E8DFD0" }}>
            <label className="font-semibold text-sm mb-1 block">Who Will She Resemble?</label>
            <p className="text-xs mb-2" style={{ color: "#7A7A7A" }}>
              Cast your vote: Mom or Dad?
            </p>
            <div className="flex gap-2">
              {["Mom", "Both", "Dad"].map((opt) => (
                <button
                  key={opt}
                  onClick={() => setResembles(opt)}
                  className="flex-1 py-2 rounded-full text-sm font-medium border-none cursor-pointer"
                  style={{
                    backgroundColor: resembles === opt ? "#6B8EAE" : "#E8F0F6",
                    color: resembles === opt ? "white" : "#4A6F8A",
                  }}
                >
                  {opt === "Mom" ? "👩 Mom" : opt === "Dad" ? "👨 Dad" : "👫 Both"}
                </button>
              ))}
            </div>
          </div>

          {/* Dimples */}
          <div className="mb-5 p-4 rounded-xl" style={{ backgroundColor: "white", border: "1px solid #E8DFD0" }}>
            <label className="font-semibold text-sm mb-1 block">Dimples?</label>
            <p className="text-xs mb-2" style={{ color: "#7A7A7A" }}>
              Will those cheeks have dimples?
            </p>
            <div className="flex gap-2">
              {[
                { val: true, label: "Yes! 😊" },
                { val: false, label: "Nope" },
              ].map(({ val, label }) => (
                <button
                  key={String(val)}
                  onClick={() => setDimples(val)}
                  className="flex-1 py-2 rounded-full text-sm font-medium border-none cursor-pointer"
                  style={{
                    backgroundColor: dimples === val ? (val ? "#C4A265" : "#6B8EAE") : "#E8F0F6",
                    color: dimples === val ? "white" : "#4A6F8A",
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Zodiac */}
          <div className="mb-5 p-4 rounded-xl" style={{ backgroundColor: "white", border: "1px solid #E8DFD0" }}>
            <label className="font-semibold text-sm mb-1 block">Birth Month Zodiac</label>
            <p className="text-xs mb-2" style={{ color: "#7A7A7A" }}>
              What&apos;s your zodiac star sign bet?
            </p>
            <select
              value={zodiac}
              onChange={(e) => setZodiac(e.target.value)}
              style={{ ...inputStyle, cursor: "pointer" }}
            >
              {zodiacSigns.map((z) => (
                <option key={z} value={z}>{z}</option>
              ))}
            </select>
          </div>

          {/* Nickname */}
          <div className="mb-5 p-4 rounded-xl" style={{ backgroundColor: "white", border: "1px solid #E8DFD0" }}>
            <label className="font-semibold text-sm mb-1 block">Guess Nickname</label>
            <input
              type="text"
              placeholder="e.g. Cara, Stella, Penny..."
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              style={inputStyle}
            />
          </div>

          {/* Standout Feature */}
          <div className="mb-6 p-4 rounded-xl" style={{ backgroundColor: "white", border: "1px solid #E8DFD0" }}>
            <label className="font-semibold text-sm mb-1 block">First Standout Feature</label>
            <input
              type="text"
              placeholder="e.g. Big blue eyes, Tiny fingers..."
              value={standoutFeature}
              onChange={(e) => setStandoutFeature(e.target.value)}
              style={inputStyle}
            />
          </div>

          {/* Prediction Summary */}
          <div className="mb-8 p-4 rounded-xl" style={{ backgroundColor: "#E8F0F6", border: "1px solid #A8C4D8" }}>
            <h3 className="font-semibold text-sm mb-3 flex items-center gap-2">
              <span>📋</span> Your Prediction Summary
            </h3>
            <p className="text-xs mb-3" style={{ color: "#7A7A7A" }}>
              Review everything before you drop those bets on your predictions!
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between py-1" style={{ borderBottom: "1px solid #A8C4D8" }}>
                <span style={{ color: "#7A7A7A" }}>Size &amp; Arrival Details</span>
                <span></span>
              </div>
              <div className="flex justify-between py-1">
                <span style={{ color: "#7A7A7A" }}>Length</span>
                <span className="font-semibold">{draft.length?.toFixed(1) || "20.0"} inches</span>
              </div>
              <div className="flex justify-between py-1">
                <span style={{ color: "#7A7A7A" }}>Weight</span>
                <span className="font-semibold">{draft.weight?.lbs || 7} lbs {draft.weight?.oz || 4} oz</span>
              </div>
              <div className="flex justify-between py-1">
                <span style={{ color: "#7A7A7A" }}>Birth Date</span>
                <span className="font-semibold">{draft.birthDate || "Mar 15"}</span>
              </div>
              <div className="flex justify-between py-1">
                <span style={{ color: "#7A7A7A" }}>Birth Time</span>
                <span className="font-semibold">{draft.birthTime || "2:30 PM"}</span>
              </div>

              <div className="flex justify-between py-1 mt-2" style={{ borderBottom: "1px solid #A8C4D8" }}>
                <span style={{ color: "#7A7A7A" }}>Appearance Details</span>
                <span></span>
              </div>
              <div className="flex justify-between py-1">
                <span style={{ color: "#7A7A7A" }}>Eye Color</span>
                <span className="font-semibold">{draft.eyeColor || "Blue"}</span>
              </div>
              <div className="flex justify-between py-1">
                <span style={{ color: "#7A7A7A" }}>Hair Color</span>
                <span className="font-semibold">{draft.hairColor || "Brown"}</span>
              </div>
              <div className="flex justify-between py-1">
                <span style={{ color: "#7A7A7A" }}>Bonus Traits</span>
                <span className="font-semibold">
                  {[dimples && "Dimples", resembles && `Like ${resembles}`].filter(Boolean).join(", ") || "—"}
                </span>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => router.back()}
              className="flex-1 py-3 rounded-full font-semibold border-none cursor-pointer text-base"
              style={{ backgroundColor: "#E8F0F6", color: "#4A6F8A" }}
            >
              ← Back
            </button>
            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="flex-1 py-3 rounded-full font-semibold text-white border-none cursor-pointer text-base"
              style={{ backgroundColor: "#C4A265", opacity: submitting ? 0.6 : 1 }}
            >
              {submitting ? "Submitting..." : "Review & Submit ✨"}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
