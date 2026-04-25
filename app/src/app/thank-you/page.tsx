"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getLastSubmission } from "@/lib/store";
import { Prediction } from "@/lib/types";

export default function ThankYou() {
  const [prediction, setPrediction] = useState<Prediction | null>(null);

  useEffect(() => {
    setPrediction(getLastSubmission());
  }, []);

  if (!prediction) {
    return (
      <div className="flex flex-col min-h-full" style={{ backgroundColor: "#FDF8F0" }}>
        <Header />
        <main className="flex-1 flex items-center justify-center px-5">
          <div className="text-center">
            <p style={{ color: "#7A7A7A" }}>No prediction found.</p>
            <Link href="/predict/step-1" className="mt-4 inline-block" style={{ color: "#6B8EAE" }}>
              Make your predictions →
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-full" style={{ backgroundColor: "#FDF8F0" }}>
      <Header />
      <main className="flex-1 px-5 py-8">
        <div className="max-w-lg mx-auto text-center">
          {/* Success indicator */}
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center text-2xl mx-auto mb-3"
            style={{ backgroundColor: "#E8F0F6" }}
          >
            ✓
          </div>
          <p className="text-sm font-semibold mb-4" style={{ color: "#6B8EAE" }}>
            Saved Successfully
          </p>

          <div
            className="w-24 h-24 rounded-full flex items-center justify-center text-4xl mx-auto mb-4"
            style={{ backgroundColor: "#E8DFD0" }}
          >
            🐚
          </div>

          <h1 className="text-2xl font-bold mb-2" style={{ color: "#3A3A3A" }}>
            Thank You, {prediction.name}!
          </h1>
          <p className="text-sm mb-8" style={{ color: "#7A7A7A" }}>
            Your predictions have been submitted for baby girl&apos;s arrival. We can&apos;t wait to
            see how close you are! 🎀
          </p>

          {/* Predictions Summary */}
          <div
            className="rounded-xl p-5 text-left mb-8"
            style={{ backgroundColor: "white", border: "1px solid #E8DFD0" }}
          >
            <h3 className="font-semibold text-sm mb-4 flex items-center gap-2">
              <span>🐚</span> Your Predictions
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="flex items-center gap-2" style={{ color: "#7A7A7A" }}>
                  📏 Length
                </span>
                <span className="font-semibold">{prediction.length.toFixed(1)} inches</span>
              </div>
              <div className="flex justify-between">
                <span className="flex items-center gap-2" style={{ color: "#7A7A7A" }}>
                  ⚖️ Weight
                </span>
                <span className="font-semibold">
                  {prediction.weight.lbs} lbs {prediction.weight.oz} oz
                </span>
              </div>
              <div className="flex justify-between">
                <span className="flex items-center gap-2" style={{ color: "#7A7A7A" }}>
                  📅 Birth Date
                </span>
                <span className="font-semibold">
                  {new Date(prediction.birthDate + "T12:00:00").toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="flex items-center gap-2" style={{ color: "#7A7A7A" }}>
                  🕐 Birth Time
                </span>
                <span className="font-semibold">{prediction.birthTime}</span>
              </div>
              <div className="flex justify-between">
                <span className="flex items-center gap-2" style={{ color: "#7A7A7A" }}>
                  👁️ Eye Color
                </span>
                <span className="font-semibold">{prediction.eyeColor}</span>
              </div>
              <div className="flex justify-between">
                <span className="flex items-center gap-2" style={{ color: "#7A7A7A" }}>
                  💇 Hair Color
                </span>
                <span className="font-semibold">{prediction.hairColor}</span>
              </div>
              <div className="flex justify-between">
                <span className="flex items-center gap-2" style={{ color: "#7A7A7A" }}>
                  🌟 Bonus Traits
                </span>
                <span className="font-semibold">
                  {[prediction.dimples && "Dimples", prediction.rosyCheeks && "Rosy Cheeks"]
                    .filter(Boolean)
                    .join(", ") || "—"}
                </span>
              </div>
            </div>
          </div>

          {/* See How You Compare */}
          <div
            className="rounded-xl p-4 mb-6 flex items-center gap-3"
            style={{ backgroundColor: "#E8F0F6", border: "1px solid #A8C4D8" }}
          >
            <span className="text-2xl">📊</span>
            <div className="text-left">
              <p className="font-semibold text-sm" style={{ color: "#3A3A3A" }}>
                See How You Compare!
              </p>
              <p className="text-xs" style={{ color: "#7A7A7A" }}>
                Check out what other guests predicted and see where you stand on the leaderboard.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 max-w-xs mx-auto">
            <Link
              href="/leaderboard"
              className="block text-center font-semibold py-3 px-6 rounded-full no-underline text-white"
              style={{ backgroundColor: "#C4A265" }}
            >
              View Leaderboard &amp; Results
            </Link>
            <Link
              href="/"
              className="block text-center font-semibold py-3 px-6 rounded-full no-underline"
              style={{ color: "#6B8EAE", border: "1px solid #6B8EAE" }}
            >
              Back to Home
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
