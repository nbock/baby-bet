"use client";

import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const categories = [
  { icon: "📏", label: "Length", desc: "How long will she be?" },
  { icon: "⚖️", label: "Weight", desc: "Predict her birth weight" },
  { icon: "📅", label: "Birth Date", desc: "When will she arrive?" },
  { icon: "🕐", label: "Birth Time", desc: "Morning or midnight?" },
  { icon: "👁️", label: "Eye Color", desc: "Blue, brown, or green?" },
  { icon: "💇", label: "Hair Color", desc: "What shade?" },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-full">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="text-center px-5 py-12" style={{ background: "linear-gradient(180deg, #E8F0F6 0%, #FDF8F0 100%)" }}>
          <div className="max-w-lg mx-auto">
            <div className="flex justify-center mb-4">
              <div
                className="w-28 h-28 rounded-full flex items-center justify-center text-5xl"
                style={{ backgroundColor: "#E8DFD0" }}
              >
                🐚
              </div>
            </div>
            <div className="flex justify-center gap-1 mb-4">
              {[0, 1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: i === 0 ? "#6B8EAE" : "#E8DFD0" }}
                />
              ))}
            </div>
            <h1 className="text-3xl font-bold mb-3" style={{ color: "#3A3A3A" }}>
              Can You Guess Baby Girl&apos;s Details?
            </h1>
            <p className="text-base mb-6" style={{ color: "#7A7A7A" }}>
              Join the fun! Place your friendly predictions on everything from birth weight to eye
              color. The closest guesses win bragging rights! 🎀
            </p>
            <div className="flex flex-col gap-3 max-w-xs mx-auto">
              <Link
                href="/predict/step-1"
                className="block text-center font-semibold py-3 px-6 rounded-full no-underline text-white"
                style={{ backgroundColor: "#6B8EAE" }}
              >
                Make Your Predictions
              </Link>
              <Link
                href="/leaderboard"
                className="block text-center font-semibold py-3 px-6 rounded-full no-underline border"
                style={{ color: "#6B8EAE", borderColor: "#6B8EAE" }}
              >
                View Leaderboard
              </Link>
            </div>
          </div>
        </section>

        {/* Betting Categories */}
        <section className="px-5 py-10">
          <div className="max-w-lg mx-auto">
            <p className="text-xs tracking-widest text-center mb-1" style={{ color: "#7A7A7A" }}>
              WHAT WILL YOU PREDICT?
            </p>
            <h2 className="text-2xl font-bold text-center mb-6" style={{ color: "#3A3A3A" }}>
              Betting Categories
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {categories.map((cat) => (
                <div
                  key={cat.label}
                  className="rounded-xl p-4 text-center"
                  style={{ backgroundColor: "white", border: "1px solid #E8DFD0" }}
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-xl mx-auto mb-2"
                    style={{ backgroundColor: "#E8F0F6" }}
                  >
                    {cat.icon}
                  </div>
                  <p className="font-semibold text-sm" style={{ color: "#3A3A3A" }}>
                    {cat.label}
                  </p>
                  <p className="text-xs mt-1" style={{ color: "#7A7A7A" }}>
                    {cat.desc}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-6 text-center">
              <Link
                href="/predict/step-1"
                className="inline-block font-semibold py-3 px-8 rounded-full no-underline text-white"
                style={{ backgroundColor: "#6B8EAE" }}
              >
                Start Predicting Now
              </Link>
            </div>
          </div>
        </section>

        {/* Leaderboard Teaser */}
        <section className="px-5 py-10" style={{ backgroundColor: "#F5EDE0" }}>
          <div className="max-w-lg mx-auto text-center">
            <span className="text-4xl mb-3 block">🏆</span>
            <h2 className="text-2xl font-bold mb-2" style={{ color: "#3A3A3A" }}>
              Leaderboard &amp; Results
            </h2>
            <p className="text-sm mb-5" style={{ color: "#7A7A7A" }}>
              See how your predictions compare with others! Track the most popular guesses and see
              who comes closest once baby girl arrives.
            </p>
            <Link
              href="/leaderboard"
              className="inline-block font-semibold py-3 px-8 rounded-full no-underline"
              style={{ backgroundColor: "white", color: "#6B8EAE", border: "1px solid #6B8EAE" }}
            >
              View Results
            </Link>
          </div>
        </section>

        {/* Pearl on the way */}
        <section className="px-5 py-10">
          <div className="max-w-lg mx-auto text-center">
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center text-3xl mx-auto mb-4"
              style={{ backgroundColor: "#E8F0F6" }}
            >
              🐚
            </div>
            <h3 className="text-xl font-bold mb-2" style={{ color: "#3A3A3A" }}>
              A Little Pearl is on the Way
            </h3>
            <p className="text-sm" style={{ color: "#7A7A7A" }}>
              We&apos;re so excited to welcome our baby girl. Make your best guesses and join in the
              celebration!
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
