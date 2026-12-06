"use client";

import Layout from "../components/Layout";
import Link from "next/link";
import { FiFileText, FiCheckCircle, FiArrowRight } from "react-icons/fi";

export default function Home() {
  return (
    <Layout>
      <div className="flex-1 flex items-center py-8 sm:py-12">
        <div className="w-full grid lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-12 items-center">
          {/* Left: Heading + Two Translucent Cards */}
          <div className="space-y-8">
            <div>
              <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.15]">
                Build your resume and check its ATS score.
              </h1>
              <p className="mt-4 text-sm sm:text-base text-zinc-400 max-w-lg leading-relaxed">
                Edit a clean A4 resume with instant PDF export, or upload an existing PDF to get actionable ATS feedback.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <Link
                href="/resume"
                className="group flex flex-col justify-between p-6 rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/[0.1] hover:border-white/25 hover:bg-white/[0.07] shadow-lg shadow-black/20 transition-all duration-300"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-white/[0.07] border border-white/10 flex items-center justify-center text-zinc-100 mb-4 group-hover:bg-white group-hover:text-zinc-950 transition-all duration-300">
                    <FiFileText size={18} />
                  </div>
                  <h2 className="text-base font-semibold text-white">
                    Resume Builder
                  </h2>
                  <p className="mt-1.5 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    Live A4 preview and one-click PDF export.
                  </p>
                </div>
                <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-zinc-200 group-hover:text-white">
                  <span>Open builder</span>
                  <FiArrowRight
                    size={14}
                    className="group-hover:translate-x-1 transition-transform duration-200"
                  />
                </div>
              </Link>

              <Link
                href="/atsscore"
                className="group flex flex-col justify-between p-6 rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/[0.1] hover:border-white/25 hover:bg-white/[0.07] shadow-lg shadow-black/20 transition-all duration-300"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-white/[0.07] border border-white/10 flex items-center justify-center text-zinc-100 mb-4 group-hover:bg-white group-hover:text-zinc-950 transition-all duration-300">
                    <FiCheckCircle size={18} />
                  </div>
                  <h2 className="text-base font-semibold text-white">
                    ATS Checker
                  </h2>
                  <p className="mt-1.5 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    Instant ATS score and keyword feedback.
                  </p>
                </div>
                <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-zinc-200 group-hover:text-white">
                  <span>Analyze resume</span>
                  <FiArrowRight
                    size={14}
                    className="group-hover:translate-x-1 transition-transform duration-200"
                  />
                </div>
              </Link>
            </div>
          </div>

          {/* Right: Visual */}
          <div className="relative hidden lg:block">
            <div className="relative rounded-3xl overflow-hidden bg-white/[0.03] backdrop-blur-md border border-white/[0.1] p-2 shadow-2xl shadow-black/40">
              <img
                src="/hero-visual.jpg"
                alt="Resume Builder preview"
                className="w-full h-auto rounded-2xl object-cover opacity-90"
              />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
