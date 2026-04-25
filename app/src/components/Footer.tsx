import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#F5EDE0", borderTop: "1px solid #E8DFD0" }}>
      <div className="max-w-lg mx-auto px-5 py-8 text-center">
        <div className="flex items-center justify-center gap-2 mb-3">
          <span className="text-xl">🐚</span>
          <span className="font-bold" style={{ color: "#4A6F8A" }}>
            Little Pearl Predictions
          </span>
        </div>
        <p className="text-sm mb-5" style={{ color: "#7A7A7A" }}>
          A baby shower guessing game celebrating the arrival of a precious little girl
        </p>
        <div className="flex justify-center gap-6 mb-5 text-sm">
          <Link href="/" className="no-underline" style={{ color: "#6B8EAE" }}>
            Home
          </Link>
          <Link href="/predict/step-1" className="no-underline" style={{ color: "#6B8EAE" }}>
            Make Predictions
          </Link>
          <Link href="/leaderboard" className="no-underline" style={{ color: "#6B8EAE" }}>
            Leaderboard
          </Link>
        </div>
        <div className="flex justify-center gap-3 mb-5">
          {["📷", "👶", "🎀", "💕"].map((emoji, i) => (
            <span
              key={i}
              className="w-9 h-9 rounded-full flex items-center justify-center text-lg"
              style={{ backgroundColor: "#E8DFD0" }}
            >
              {emoji}
            </span>
          ))}
        </div>
        <div className="text-xs" style={{ color: "#7A7A7A" }}>
          <p>Made with love for Baby Girl&apos;s arrival</p>
        </div>
      </div>
    </footer>
  );
}
