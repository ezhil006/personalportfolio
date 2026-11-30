"use client";

import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#0E0D0C] text-white flex flex-col items-center justify-center px-6 text-center">
      <div className="relative z-10 max-w-md mx-auto flex flex-col items-center gap-6">
        <div className="w-16 h-16 rounded-2xl bg-[#221B1B] border border-white/10 flex items-center justify-center text-[#FF2D2D]">
          <Compass size={32} className="animate-spin" style={{ animationDuration: "12s" }} />
        </div>

        <div className="flex flex-col gap-2">
          <span className="font-mono-label text-xs uppercase tracking-widest text-[#FF2D2D] font-semibold">
            Error 404 • Page Not Found
          </span>
          <h1 className="font-display-heavy text-4xl sm:text-5xl tracking-tight">
            PATHWAY UNMAPPED
          </h1>
          <p className="text-[#B0ACAA] text-sm leading-relaxed mt-2">
            The page you are searching for does not exist or has been moved within the digital workspace.
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#A90E02] text-white font-medium text-sm hover:bg-[#FF2D2D] transition-colors duration-300 shadow-lg shadow-[#A90E02]/30"
        >
          <ArrowLeft size={16} />
          <span>Return Home</span>
        </Link>
      </div>
    </main>
  );
}
