"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import StepIndicator from "@/components/StepIndicator";
import { getDraft, saveDraft } from "@/lib/store";

export default function Step1() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [length, setLength] = useState(20);
  const [lbs, setLbs] = useState(7);
  const [oz, setOz] = useState(4);
  const [birthDate, setBirthDate] = useState("2025-03-15");
  const [birthTime, setBirthTime] = useState("14:30");

  useEffect(() => {
    const draft = getDraft();
    if (draft.name) setName(draft.name);
    if (draft.length) setLength(draft.length);
    if (draft.weight) {
      setLbs(draft.weight.lbs);
      setOz(draft.weight.oz);
    }
    if (draft.birthDate) setBirthDate(draft.birthDate);
    if (draft.birthTime) setBirthTime(draft.birthTime);
  }, []);

  const handleNext = () => {
    saveDraft({
      ...getDraft(),
      name,
      length,
      weight: { lbs, oz },
      birthDate,
      birthTime,
    });
    router.push("/predict/step-2");
  };

  const inputStyle = {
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

          <StepIndicator current={1} total={3} />
          <h1 className="text-2xl font-bold mb-1" style={{ color: "#3A3A3A" }}>
            Size &amp; Arrival Bets
          </h1>
          <p className="text-sm mb-6" style={{ color: "#7A7A7A" }}>
            Predict the little pearl&apos;s measurements and arrival details! 👶
          </p>

          {/* Name */}
          <div className="mb-6 p-4 rounded-xl" style={{ backgroundColor: "white", border: "1px solid #E8DFD0" }}>
            <label className="flex items-center gap-2 font-semibold text-sm mb-3">
              <span>👤</span> Your Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              style={inputStyle}
            />
          </div>

          {/* Baby Length */}
          <div className="mb-6 p-4 rounded-xl" style={{ backgroundColor: "white", border: "1px solid #E8DFD0" }}>
            <label className="flex items-center gap-2 font-semibold text-sm mb-3">
              <span>📏</span> Baby Length at Birth
            </label>
            <input
              type="range"
              min={16}
              max={24}
              step={0.5}
              value={length}
              onChange={(e) => setLength(parseFloat(e.target.value))}
              className="mb-2"
            />
            <div className="text-center">
              <span
                className="inline-block px-4 py-2 rounded-full text-sm font-semibold"
                style={{ backgroundColor: "#E8F0F6", color: "#4A6F8A" }}
              >
                {length.toFixed(1)} inches
              </span>
            </div>
          </div>

          {/* Birth Weight */}
          <div className="mb-6 p-4 rounded-xl" style={{ backgroundColor: "white", border: "1px solid #E8DFD0" }}>
            <label className="flex items-center gap-2 font-semibold text-sm mb-3">
              <span>⚖️</span> Birth Weight
            </label>
            <div className="flex gap-3 mb-2">
              <div className="flex-1">
                <p className="text-xs mb-1" style={{ color: "#7A7A7A" }}>Pounds</p>
                <input
                  type="range"
                  min={4}
                  max={11}
                  step={1}
                  value={lbs}
                  onChange={(e) => setLbs(parseInt(e.target.value))}
                />
              </div>
              <div className="flex-1">
                <p className="text-xs mb-1" style={{ color: "#7A7A7A" }}>Ounces</p>
                <input
                  type="range"
                  min={0}
                  max={15}
                  step={1}
                  value={oz}
                  onChange={(e) => setOz(parseInt(e.target.value))}
                />
              </div>
            </div>
            <div className="text-center">
              <span
                className="inline-block px-4 py-2 rounded-full text-sm font-semibold"
                style={{ backgroundColor: "#E8F0F6", color: "#4A6F8A" }}
              >
                {lbs} lbs {oz} oz
              </span>
            </div>
          </div>

          {/* Birth Date */}
          <div className="mb-6 p-4 rounded-xl" style={{ backgroundColor: "white", border: "1px solid #E8DFD0" }}>
            <label className="flex items-center gap-2 font-semibold text-sm mb-3">
              <span>📅</span> Birth Date
            </label>
            <p className="text-xs mb-2" style={{ color: "#7A7A7A" }}>Due date: February 14, 2025</p>
            <input
              type="date"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              style={inputStyle}
            />
            <div className="text-center mt-2">
              <span
                className="inline-block px-4 py-2 rounded-full text-xs font-semibold"
                style={{ backgroundColor: "#E8F0F6", color: "#4A6F8A" }}
              >
                ✨ {new Date(birthDate + "T12:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
              </span>
            </div>
          </div>

          {/* Birth Time */}
          <div className="mb-8 p-4 rounded-xl" style={{ backgroundColor: "white", border: "1px solid #E8DFD0" }}>
            <label className="flex items-center gap-2 font-semibold text-sm mb-3">
              <span>🕐</span> Birth Time
            </label>
            <input
              type="time"
              value={birthTime}
              onChange={(e) => setBirthTime(e.target.value)}
              style={inputStyle}
            />
            <div className="text-center mt-2">
              <span
                className="inline-block px-4 py-2 rounded-full text-xs font-semibold"
                style={{ backgroundColor: "#E8F0F6", color: "#4A6F8A" }}
              >
                🕐 {birthTime}
              </span>
            </div>
          </div>

          <button
            onClick={handleNext}
            disabled={!name.trim()}
            className="w-full py-3 rounded-full font-semibold text-white border-none cursor-pointer text-base disabled:opacity-50"
            style={{ backgroundColor: "#6B8EAE" }}
          >
            Next: Appearance →
          </button>
        </div>
      </main>
    </div>
  );
}
