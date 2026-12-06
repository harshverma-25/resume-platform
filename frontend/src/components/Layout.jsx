"use client";

import Navbar from "./Navbar";

export default function Layout({ children }) {
  return (
    <div className="relative min-h-screen flex flex-col bg-[#0b0b0e] text-zinc-100 overflow-x-hidden">
      {/* Subtle static ambient top glow for depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(255,255,255,0.05),transparent)]"
      />

      <Navbar />

      <main className="relative flex-1 pt-16 flex flex-col">
        <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 flex-1 flex flex-col">
          {children}
        </div>
      </main>
    </div>
  );
}
