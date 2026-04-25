"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import StepIndicator from "@/components/StepIndicator";
import { getDraft, saveDraft } from "@/lib/store";

const eyeColors = ["Blue", "Green", "Brown", "Hazel", "Mixed", "Surprise"];
const hairColors = ["Lt. Brown", "Brown", "Dk. Brown", "Blonde", "Red", "Not Sure"];
const hairAtBirthOptions = ["Full Head", "Some Fuzz", "Bald Beauty"];
const hairTextures = ["Curly", "Wavy", "Straight"];

function ChipGroup({
  label,
  icon,
  options,
  value,
  onChange,
}: {
  label: string;
  icon: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="mb-6 p-4 rounded-xl" style={{ backgroundColor: "white", border: "1px solid #E8DFD0" }}>
      <label className="flex items-center gap-2 font-semibold text-sm mb-3">
        <span>{icon}</span> {label}
      </label>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt}
            onClick={() => onChange(opt)}
            className="px-4 py-2 rounded-full text-sm font-medium border-none cursor-pointer transition-all"
            style={{
              backgroundColor: value === opt ? "#6B8EAE" : "#E8F0F6",
              color: value === opt ? "white" : "#4A6F8A",
            }}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Step2() {
  const router = useRouter();
  const [eyeColor, setEyeColor] = useState("Blue");
  const [hairColor, setHairColor] = useState("Brown");
  const [hairAtBirth, setHairAtBirth] = useState("Full Head");
  const [hairTexture, setHairTexture] = useState("Straight");
  const [rosyCheeks, setRosyCheeks] = useState(true);

  useEffect(() => {
    const draft = getDraft();
    if (draft.eyeColor) setEyeColor(draft.eyeColor);
    if (draft.hairColor) setHairColor(draft.hairColor);
    if (draft.hairAtBirth) setHairAtBirth(draft.hairAtBirth);
    if (draft.hairTexture) setHairTexture(draft.hairTexture);
    if (draft.rosyCheeks !== undefined) setRosyCheeks(draft.rosyCheeks);
  }, []);

  const handleNext = () => {
    saveDraft({
      ...getDraft(),
      eyeColor,
      hairColor,
      hairAtBirth,
      hairTexture,
      rosyCheeks,
    });
    router.push("/predict/step-3");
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

          <StepIndicator current={2} total={3} />
          <h1 className="text-2xl font-bold mb-1" style={{ color: "#3A3A3A" }}>
            Baby Girl&apos;s Appearance
          </h1>
          <p className="text-sm mb-6" style={{ color: "#7A7A7A" }}>
            What will our little pearl look like? 👶
          </p>

          <ChipGroup label="Eye Color" icon="👁️" options={eyeColors} value={eyeColor} onChange={setEyeColor} />
          <ChipGroup label="Hair Color" icon="💇" options={hairColors} value={hairColor} onChange={setHairColor} />
          <ChipGroup label="Hair at Birth" icon="👶" options={hairAtBirthOptions} value={hairAtBirth} onChange={setHairAtBirth} />
          <ChipGroup label="Hair Texture" icon="〰️" options={hairTextures} value={hairTexture} onChange={setHairTexture} />

          {/* Rosy Cheeks */}
          <div className="mb-8 p-4 rounded-xl" style={{ backgroundColor: "white", border: "1px solid #E8DFD0" }}>
            <label className="flex items-center gap-2 font-semibold text-sm mb-3">
              <span>🌸</span> Rosy Cheeks?
            </label>
            <p className="text-xs mb-3" style={{ color: "#7A7A7A" }}>
              She&apos;ll have the rosiest cheeks!
            </p>
            <div className="flex gap-2">
              {[true, false].map((val) => (
                <button
                  key={String(val)}
                  onClick={() => setRosyCheeks(val)}
                  className="flex-1 py-2 rounded-full text-sm font-medium border-none cursor-pointer"
                  style={{
                    backgroundColor: rosyCheeks === val ? "#6B8EAE" : "#E8F0F6",
                    color: rosyCheeks === val ? "white" : "#4A6F8A",
                  }}
                >
                  {val ? "Yes! 🌸" : "Not Sure"}
                </button>
              ))}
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
              onClick={handleNext}
              className="flex-1 py-3 rounded-full font-semibold text-white border-none cursor-pointer text-base"
              style={{ backgroundColor: "#6B8EAE" }}
            >
              Next: Bonus →
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
