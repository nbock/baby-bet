"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getAllPredictions } from "@/lib/store";
import { Prediction } from "@/lib/types";

function countBy<T>(arr: T[], fn: (item: T) => string): Record<string, number> {
  const counts: Record<string, number> = {};
  arr.forEach((item) => {
    const key = fn(item);
    counts[key] = (counts[key] || 0) + 1;
  });
  return counts;
}

function BarChart({ data, colorMap }: { data: Record<string, number>; colorMap?: Record<string, string> }) {
  const total = Object.values(data).reduce((a, b) => a + b, 0);
  const sorted = Object.entries(data).sort((a, b) => b[1] - a[1]);
  const max = sorted[0]?.[1] || 1;

  const defaultColors: Record<string, string> = {
    Blue: "#6B8EAE",
    Brown: "#8B6914",
    Green: "#5A8A5A",
    Hazel: "#8B7D3C",
    Mixed: "#9B7CB8",
    Surprise: "#E8B4B8",
    "Lt. Brown": "#C4A265",
    "Dk. Brown": "#654321",
    Blonde: "#DAA520",
    Red: "#CD5C5C",
    "Not Sure": "#7A7A7A",
  };
  const colors = colorMap || defaultColors;

  return (
    <div className="space-y-2">
      {sorted.map(([label, count]) => {
        const pct = Math.round((count / total) * 100);
        return (
          <div key={label} className="flex items-center gap-2 text-sm">
            <span className="w-16 text-right" style={{ color: "#7A7A7A", fontSize: "12px" }}>
              {label}
            </span>
            <div className="flex-1 h-6 rounded-full overflow-hidden" style={{ backgroundColor: "#E8DFD0" }}>
              <div
                className="h-full rounded-full flex items-center px-2 text-xs text-white font-semibold transition-all"
                style={{
                  width: `${Math.max((count / max) * 100, 15)}%`,
                  backgroundColor: colors[label] || "#6B8EAE",
                }}
              >
                {pct}%
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function StatCard({
  icon,
  title,
  value,
  subtitle,
  color,
}: {
  icon: string;
  title: string;
  value: string;
  subtitle: string;
  color: string;
}) {
  return (
    <div className="rounded-xl p-4 mb-4" style={{ backgroundColor: "white", border: "1px solid #E8DFD0" }}>
      <div className="flex items-start justify-between mb-2">
        <div>
          <h3 className="font-semibold text-sm" style={{ color: "#3A3A3A" }}>
            {icon} {title}
          </h3>
          <p className="text-xs" style={{ color: "#7A7A7A" }}>
            {subtitle}
          </p>
        </div>
      </div>
      <span
        className="inline-block px-4 py-1 rounded-full text-sm font-bold text-white"
        style={{ backgroundColor: color }}
      >
        {value}
      </span>
    </div>
  );
}

export default function Leaderboard() {
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllPredictions().then((data) => {
      setPredictions(data);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col min-h-full" style={{ backgroundColor: "#FDF8F0" }}>
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <p style={{ color: "#7A7A7A" }}>Loading predictions...</p>
        </main>
      </div>
    );
  }

  if (predictions.length === 0) {
    return (
      <div className="flex flex-col min-h-full" style={{ backgroundColor: "#FDF8F0" }}>
        <Header />
        <main className="flex-1 flex items-center justify-center px-5">
          <div className="text-center">
            <span className="text-4xl mb-3 block">🐚</span>
            <h2 className="text-xl font-bold mb-2" style={{ color: "#3A3A3A" }}>No predictions yet!</h2>
            <p className="text-sm mb-4" style={{ color: "#7A7A7A" }}>Be the first to make your predictions for baby girl.</p>
            <Link
              href="/predict/step-1"
              className="inline-block font-semibold py-3 px-8 rounded-full no-underline text-white"
              style={{ backgroundColor: "#C4A265" }}
            >
              Make Your Predictions
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const eyeColorCounts = countBy(predictions, (p) => p.eyeColor);
  const hairColorCounts = countBy(predictions, (p) => p.hairColor);
  const birthDateCounts = countBy(predictions, (p) => p.birthDate);

  const mostPopularEyeColor = Object.entries(eyeColorCounts).sort((a, b) => b[1] - a[1])[0];
  const mostPopularBirthDate = Object.entries(birthDateCounts).sort((a, b) => b[1] - a[1])[0];

  const avgWeight =
    predictions.reduce((sum, p) => sum + p.weight.lbs + p.weight.oz / 16, 0) / predictions.length;
  const avgLbs = Math.floor(avgWeight);
  const avgOz = Math.round((avgWeight - avgLbs) * 16);

  const avgLength = predictions.reduce((sum, p) => sum + p.length, 0) / predictions.length;

  const bonusTraitCounts: Record<string, number> = {};
  predictions.forEach((p) => {
    if (p.temperament) {
      bonusTraitCounts[p.temperament] = (bonusTraitCounts[p.temperament] || 0) + 1;
    }
  });
  const topBonusTrait = Object.entries(bonusTraitCounts).sort((a, b) => b[1] - a[1])[0];

  // Additional appearance counts
  const hairAtBirthCounts = countBy(predictions, (p) => p.hairAtBirth);
  const hairTextureCounts = countBy(predictions, (p) => p.hairTexture);
  const rosyCheeksCounts = countBy(predictions, (p) => p.rosyCheeks ? "Yes" : "No");

  // Bonus prediction counts
  const resemblesCounts = countBy(predictions, (p) => p.resembles);
  const dimplesCounts = countBy(predictions, (p) => p.dimples ? "Yes" : "No");
  const zodiacCounts = countBy(predictions, (p) => p.zodiac);

  // Collect free-text fields (nickname, standoutFeature, temperament)
  const nicknames = predictions.map((p) => p.nickname).filter(Boolean);
  const standoutFeatures = predictions.map((p) => p.standoutFeature).filter(Boolean);

  // Weight distribution
  const weightBuckets: Record<string, number> = {};
  predictions.forEach((p) => {
    const total = p.weight.lbs + p.weight.oz / 16;
    const bucket = `${Math.floor(total)} lbs`;
    weightBuckets[bucket] = (weightBuckets[bucket] || 0) + 1;
  });

  // Most predicted dates
  const dateCounts = countBy(predictions, (p) => {
    const d = new Date(p.birthDate + "T12:00:00");
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  });

  // Most predicted times
  const timeCounts = countBy(predictions, (p) => {
    const h = parseInt(p.birthTime.split(":")[0]);
    if (h < 6) return "Night";
    if (h < 12) return "Morning";
    if (h < 18) return "Afternoon";
    return "Evening";
  });

  return (
    <div className="flex flex-col min-h-full" style={{ backgroundColor: "#FDF8F0" }}>
      <Header />
      <main className="flex-1 px-5 py-8">
        <div className="max-w-lg mx-auto">
          <p className="text-xs tracking-widest text-center mb-1" style={{ color: "#7A7A7A" }}>
            🐚 COMMUNITY RESULTS 🐚
          </p>
          <h1 className="text-2xl font-bold text-center mb-1" style={{ color: "#3A3A3A" }}>
            Leaderboard
          </h1>
          <p className="text-sm text-center mb-8" style={{ color: "#7A7A7A" }}>
            See what everyone predicted for baby girl!
          </p>

          {/* Top Predictions */}
          <h2 className="text-xs tracking-widest mb-3" style={{ color: "#7A7A7A" }}>
            🐚 TOP PREDICTIONS
          </h2>

          <StatCard
            icon="👁️"
            title="Most Selected Eye Color"
            value={`${mostPopularEyeColor[0]} — ${Math.round((mostPopularEyeColor[1] / predictions.length) * 100)}%`}
            subtitle={`${predictions.length} guests participated`}
            color="#6B8EAE"
          />

          <StatCard
            icon="📅"
            title="Most Common Birth Date"
            value={new Date(mostPopularBirthDate[0] + "T12:00:00").toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })}
            subtitle={`${predictions.length} guests participated`}
            color="#C4A265"
          />

          <StatCard
            icon="⚖️"
            title="Closest Avg Weight"
            value={`${avgLbs} lbs ${avgOz} oz`}
            subtitle={`Range: ${Math.min(...predictions.map((p) => p.weight.lbs))}-${Math.max(...predictions.map((p) => p.weight.lbs + 1))} lbs`}
            color="#6B8EAE"
          />

          {topBonusTrait && (
            <StatCard
              icon="🌟"
              title="Favorite Bonus Trait"
              value={topBonusTrait[0]}
              subtitle={`${predictions.length} guests participated`}
              color="#E8B4B8"
            />
          )}

          {/* Eye Color Chart */}
          <div className="rounded-xl p-5 mb-4" style={{ backgroundColor: "white", border: "1px solid #E8DFD0" }}>
            <h3 className="font-semibold text-sm mb-4" style={{ color: "#3A3A3A" }}>
              👁️ Eye Color Trends
            </h3>
            <BarChart data={eyeColorCounts} />
          </div>

          {/* Hair Color Chart */}
          <div className="rounded-xl p-5 mb-4" style={{ backgroundColor: "white", border: "1px solid #E8DFD0" }}>
            <h3 className="font-semibold text-sm mb-4" style={{ color: "#3A3A3A" }}>
              💇 Hair Color Predictions
            </h3>
            <BarChart data={hairColorCounts} />
          </div>

          {/* Hair at Birth */}
          <div className="rounded-xl p-5 mb-4" style={{ backgroundColor: "white", border: "1px solid #E8DFD0" }}>
            <h3 className="font-semibold text-sm mb-4" style={{ color: "#3A3A3A" }}>
              👶 Hair at Birth
            </h3>
            <BarChart
              data={hairAtBirthCounts}
              colorMap={{ "Full Head": "#6B8EAE", "Some Fuzz": "#C4A265", "Bald Beauty": "#E8B4B8" }}
            />
          </div>

          {/* Hair Texture */}
          <div className="rounded-xl p-5 mb-4" style={{ backgroundColor: "white", border: "1px solid #E8DFD0" }}>
            <h3 className="font-semibold text-sm mb-4" style={{ color: "#3A3A3A" }}>
              〰️ Hair Texture
            </h3>
            <BarChart
              data={hairTextureCounts}
              colorMap={{ Curly: "#C4A265", Wavy: "#6B8EAE", Straight: "#8B6914" }}
            />
          </div>

          {/* Rosy Cheeks */}
          <div className="rounded-xl p-5 mb-4" style={{ backgroundColor: "white", border: "1px solid #E8DFD0" }}>
            <h3 className="font-semibold text-sm mb-4" style={{ color: "#3A3A3A" }}>
              🥰 Rosy Cheeks?
            </h3>
            <BarChart
              data={rosyCheeksCounts}
              colorMap={{ Yes: "#E8B4B8", No: "#6B8EAE" }}
            />
          </div>

          {/* Size Forecasts */}
          <div className="rounded-xl p-5 mb-4" style={{ backgroundColor: "white", border: "1px solid #E8DFD0" }}>
            <h3 className="font-semibold text-sm mb-4" style={{ color: "#3A3A3A" }}>
              ⚖️ Size Forecasts
            </h3>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="rounded-lg p-3 text-center" style={{ backgroundColor: "#E8F0F6" }}>
                <p className="text-xs" style={{ color: "#7A7A7A" }}>Avg Weight Guess</p>
                <p className="font-bold text-lg" style={{ color: "#4A6F8A" }}>
                  {avgLbs} lbs {avgOz} oz
                </p>
              </div>
              <div className="rounded-lg p-3 text-center" style={{ backgroundColor: "#E8F0F6" }}>
                <p className="text-xs" style={{ color: "#7A7A7A" }}>Avg Length Guess</p>
                <p className="font-bold text-lg" style={{ color: "#4A6F8A" }}>
                  {avgLength.toFixed(1)} in
                </p>
              </div>
            </div>
            <h4 className="text-xs mb-2" style={{ color: "#7A7A7A" }}>Weight Distribution</h4>
            <BarChart
              data={weightBuckets}
              colorMap={Object.fromEntries(
                Object.keys(weightBuckets).map((k) => [k, "#6B8EAE"])
              )}
            />
          </div>

          {/* Arrival Date & Time */}
          <div className="rounded-xl p-5 mb-8" style={{ backgroundColor: "white", border: "1px solid #E8DFD0" }}>
            <h3 className="font-semibold text-sm mb-4" style={{ color: "#3A3A3A" }}>
              📅 Arrival Date &amp; Time
            </h3>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="rounded-lg p-3 text-center" style={{ backgroundColor: "#E8F0F6" }}>
                <p className="text-xs" style={{ color: "#7A7A7A" }}>Most Predicted Date</p>
                <p className="font-bold" style={{ color: "#4A6F8A" }}>
                  {Object.entries(dateCounts).sort((a, b) => b[1] - a[1])[0]?.[0]}
                </p>
              </div>
              <div className="rounded-lg p-3 text-center" style={{ backgroundColor: "#E8F0F6" }}>
                <p className="text-xs" style={{ color: "#7A7A7A" }}>Most Predicted Time</p>
                <p className="font-bold" style={{ color: "#4A6F8A" }}>
                  {Object.entries(timeCounts).sort((a, b) => b[1] - a[1])[0]?.[0]}
                </p>
              </div>
            </div>
          </div>

          {/* Bonus Predictions */}
          <h2 className="text-xs tracking-widest mb-3" style={{ color: "#7A7A7A" }}>
            🐚 BONUS PREDICTIONS
          </h2>

          {/* Who Will She Resemble */}
          <div className="rounded-xl p-5 mb-4" style={{ backgroundColor: "white", border: "1px solid #E8DFD0" }}>
            <h3 className="font-semibold text-sm mb-4" style={{ color: "#3A3A3A" }}>
              👨‍👩‍👧 Who Will She Resemble?
            </h3>
            <BarChart
              data={resemblesCounts}
              colorMap={{ Mom: "#E8B4B8", Dad: "#6B8EAE", Both: "#C4A265" }}
            />
          </div>

          {/* Dimples */}
          <div className="rounded-xl p-5 mb-4" style={{ backgroundColor: "white", border: "1px solid #E8DFD0" }}>
            <h3 className="font-semibold text-sm mb-4" style={{ color: "#3A3A3A" }}>
              😊 Dimples?
            </h3>
            <BarChart
              data={dimplesCounts}
              colorMap={{ Yes: "#C4A265", No: "#6B8EAE" }}
            />
          </div>

          {/* Zodiac */}
          <div className="rounded-xl p-5 mb-4" style={{ backgroundColor: "white", border: "1px solid #E8DFD0" }}>
            <h3 className="font-semibold text-sm mb-4" style={{ color: "#3A3A3A" }}>
              ⭐ Zodiac Sign Predictions
            </h3>
            <BarChart
              data={zodiacCounts}
              colorMap={Object.fromEntries(
                Object.keys(zodiacCounts).map((k) => [k, "#6B8EAE"])
              )}
            />
          </div>

          {/* Temperament */}
          {topBonusTrait && (
            <div className="rounded-xl p-5 mb-4" style={{ backgroundColor: "white", border: "1px solid #E8DFD0" }}>
              <h3 className="font-semibold text-sm mb-4" style={{ color: "#3A3A3A" }}>
                🧸 Temperament Guesses
              </h3>
              <div className="flex flex-wrap gap-2">
                {Object.entries(bonusTraitCounts)
                  .sort((a, b) => b[1] - a[1])
                  .map(([trait, count]) => (
                    <span
                      key={trait}
                      className="inline-block px-3 py-1 rounded-full text-xs font-medium"
                      style={{ backgroundColor: "#E8F0F6", color: "#4A6F8A" }}
                    >
                      {trait} {count > 1 ? `(${count})` : ""}
                    </span>
                  ))}
              </div>
            </div>
          )}

          {/* Nicknames */}
          {nicknames.length > 0 && (
            <div className="rounded-xl p-5 mb-4" style={{ backgroundColor: "white", border: "1px solid #E8DFD0" }}>
              <h3 className="font-semibold text-sm mb-4" style={{ color: "#3A3A3A" }}>
                💕 Nickname Suggestions
              </h3>
              <div className="flex flex-wrap gap-2">
                {nicknames.map((name, i) => (
                  <span
                    key={i}
                    className="inline-block px-3 py-1 rounded-full text-xs font-medium"
                    style={{ backgroundColor: "#F5EDE0", color: "#8B6914" }}
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Standout Features */}
          {standoutFeatures.length > 0 && (
            <div className="rounded-xl p-5 mb-8" style={{ backgroundColor: "white", border: "1px solid #E8DFD0" }}>
              <h3 className="font-semibold text-sm mb-4" style={{ color: "#3A3A3A" }}>
                ✨ Predicted Standout Features
              </h3>
              <div className="flex flex-wrap gap-2">
                {standoutFeatures.map((feature, i) => (
                  <span
                    key={i}
                    className="inline-block px-3 py-1 rounded-full text-xs font-medium"
                    style={{ backgroundColor: "#E8F0F6", color: "#4A6F8A" }}
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* CTA */}
          <p className="text-center text-sm mb-4" style={{ color: "#7A7A7A" }}>
            Want to make your own predictions?
          </p>
          <div className="flex flex-col gap-3 max-w-xs mx-auto">
            <Link
              href="/predict/step-1"
              className="block text-center font-semibold py-3 px-6 rounded-full no-underline text-white"
              style={{ backgroundColor: "#C4A265" }}
            >
              Make Your Predictions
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
