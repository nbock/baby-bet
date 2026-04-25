"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <header
      className="sticky top-0 z-50 backdrop-blur-md"
      style={{ backgroundColor: "rgba(253,248,240,0.9)", borderBottom: "1px solid #E8DFD0" }}
    >
      <div className="max-w-lg mx-auto flex items-center justify-between px-5 py-3">
        <Link href="/" className="flex items-center gap-2 no-underline">
          <span className="text-2xl">🐚</span>
          <span className="font-bold text-lg" style={{ color: "#4A6F8A" }}>
            Little Pearl
          </span>
        </Link>
        {isHome ? (
          <Link
            href="/predict/step-1"
            className="text-sm font-semibold px-4 py-2 rounded-full no-underline"
            style={{ backgroundColor: "#6B8EAE", color: "white" }}
          >
            Sign Up
          </Link>
        ) : (
          <Link
            href="/"
            className="text-sm font-semibold px-4 py-2 rounded-full no-underline"
            style={{ backgroundColor: "#6B8EAE", color: "white" }}
          >
            Home
          </Link>
        )}
      </div>
    </header>
  );
}
