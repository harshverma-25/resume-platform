"use client";

import { useState, useEffect } from "react";
import {
  FiUploadCloud,
  FiFileText,
  FiCheck,
  FiX,
  FiAlertCircle,
  FiArrowLeft,
  FiArrowRight,
  FiTrendingUp,
} from "react-icons/fi";
import Layout from "@/components/Layout";
import api from "@/lib/api";

const LOADING_STEPS = [
  {
    title: "Extracting text from PDF",
    detail: "Reading layout, sections, and formatting",
  },
  {
    title: "Evaluating ATS compatibility",
    detail: "Checking structure, readability, and parseability",
  },
  {
    title: "Matching industry keywords",
    detail: "Scanning technical skills and impact metrics",
  },
  {
    title: "Generating tailored feedback",
    detail: "Reviewing projects and preparing suggestions",
  },
];

function AnalysisLoadingState({ step, elapsedSeconds, fileName }) {
  const progress = Math.min(94, Math.round(((step + 1) / LOADING_STEPS.length) * 85 + Math.min(9, elapsedSeconds * 0.4)));

  return (
    <div className="space-y-6">
      {/* Main Progress Card */}
      <div className="max-w-2xl mx-auto p-6 sm:p-7 rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/[0.1] shadow-xl shadow-black/20 space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="relative w-11 h-11 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center shrink-0">
              <div className="w-5 h-5 rounded-full border-2 border-zinc-600 border-t-white animate-spin" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-white">
                {LOADING_STEPS[step]?.title ?? "Analyzing resume"}
              </h2>
              <p className="text-xs text-zinc-400 mt-0.5">
                {LOADING_STEPS[step]?.detail ?? "Please wait a moment..."}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/[0.08] text-[11px] font-medium text-zinc-300 tabular-nums">
              {elapsedSeconds}s
            </span>
          </div>
        </div>

        {/* File pill + Progress bar */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs text-zinc-500">
            <span className="truncate max-w-[240px] sm:max-w-sm flex items-center gap-1.5 text-zinc-400">
              <FiFileText size={12} className="shrink-0" />
              <span className="truncate">{fileName || "resume.pdf"}</span>
            </span>
            <span className="tabular-nums text-zinc-400">{progress}%</span>
          </div>
          <div className="h-1.5 w-full bg-white/[0.06] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-zinc-300 via-white to-zinc-300 rounded-full transition-all duration-700 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Step Checklist */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
          {LOADING_STEPS.map((item, idx) => {
            const isDone = idx < step;
            const isActive = idx === step;
            return (
              <div
                key={item.title}
                className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-xs transition-all duration-300 ${
                  isDone
                    ? "bg-emerald-500/[0.06] border-emerald-500/20 text-emerald-300"
                    : isActive
                    ? "bg-white/[0.06] border-white/15 text-white"
                    : "bg-white/[0.015] border-white/[0.05] text-zinc-500"
                }`}
              >
                {isDone ? (
                  <FiCheck size={13} className="text-emerald-400 shrink-0" />
                ) : isActive ? (
                  <span className="w-2 h-2 rounded-full bg-white animate-pulse shrink-0 ml-0.5 mr-0.5" />
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-700 shrink-0 ml-0.5 mr-0.5" />
                )}
                <span className="truncate">{item.title}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Subtle Skeleton Preview of Upcoming Report */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 opacity-60">
        <div className="p-6 rounded-2xl bg-white/[0.03] backdrop-blur-md border border-white/[0.08] flex flex-col items-center justify-center gap-4">
          <div className="h-3 w-20 rounded-full bg-white/[0.07] animate-pulse" />
          <div className="w-24 h-24 rounded-full border-4 border-white/[0.08] animate-pulse" />
          <div className="h-5 w-24 rounded-full bg-white/[0.07] animate-pulse" />
        </div>

        <div className="md:col-span-2 p-6 rounded-2xl bg-white/[0.03] backdrop-blur-md border border-white/[0.08] flex flex-col justify-center gap-3">
          <div className="h-3 w-20 rounded-full bg-white/[0.07] animate-pulse" />
          <div className="h-3.5 w-full rounded-full bg-white/[0.06] animate-pulse" />
          <div className="h-3.5 w-11/12 rounded-full bg-white/[0.06] animate-pulse" />
          <div className="h-3.5 w-4/5 rounded-full bg-white/[0.06] animate-pulse" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 opacity-50">
        {[1, 2].map((i) => (
          <div
            key={i}
            className="p-6 rounded-2xl bg-white/[0.03] backdrop-blur-md border border-white/[0.08] space-y-3"
          >
            <div className="h-4 w-28 rounded-full bg-white/[0.08] animate-pulse" />
            <div className="h-3 w-full rounded-full bg-white/[0.05] animate-pulse" />
            <div className="h-3 w-5/6 rounded-full bg-white/[0.05] animate-pulse" />
            <div className="h-3 w-4/6 rounded-full bg-white/[0.05] animate-pulse" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AtsScorePage() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!loading) return;
    setLoadingStep(0);
    setElapsedSeconds(0);

    const stepInterval = setInterval(() => {
      setLoadingStep((prev) => {
        const next = prev + 1;
        if (next >= LOADING_STEPS.length - 1) {
          clearInterval(stepInterval);
          return LOADING_STEPS.length - 1;
        }
        return next;
      });
    }, 3500);

    const timerInterval = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);

    return () => {
      clearInterval(stepInterval);
      clearInterval(timerInterval);
    };
  }, [loading]);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile && selectedFile.type === "application/pdf") {
      setFile(selectedFile);
      setError("");
    } else if (selectedFile) {
      setFile(null);
      setError("Please select a valid PDF file.");
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a PDF resume to analyze.");
      return;
    }
    setLoading(true);
    setError("");

    const formData = new FormData();
    formData.append("resume", file);

    try {
      const response = await api.post("/api/ats/analyze", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (response.data && response.data.success) {
        setResult(response.data.data);
      } else {
        setError(response.data?.message || "Failed to analyze resume.");
      }
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message ||
          "An unexpected error occurred while analyzing the resume."
      );
    } finally {
      setLoading(false);
    }
  };

  const getScoreMeta = (score) => {
    if (score >= 80) {
      return {
        label: "Strong Match",
        text: "text-emerald-400",
        ring: "stroke-emerald-400",
        badge: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
      };
    }
    if (score >= 50) {
      return {
        label: "Needs Improvement",
        text: "text-amber-400",
        ring: "stroke-amber-400",
        badge: "bg-amber-500/10 text-amber-400 border-amber-500/20",
      };
    }
    return {
      label: "Weak Match",
      text: "text-red-400",
      ring: "stroke-red-400",
      badge: "bg-red-500/10 text-red-400 border-red-500/20",
    };
  };

  const renderScoreRing = (score) => {
    const meta = getScoreMeta(score);
    const radius = 44;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (Math.min(100, Math.max(0, score)) / 100) * circumference;

    return (
      <div className="relative w-28 h-28 flex items-center justify-center">
        <svg className="w-28 h-28 -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            strokeWidth="7"
            className="stroke-zinc-800"
          />
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className={`${meta.ring} transition-all duration-700`}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-3xl font-semibold tracking-tight ${meta.text}`}>
            {score}
          </span>
          <span className="text-[11px] text-zinc-500">/ 100</span>
        </div>
      </div>
    );
  };

  return (
    <Layout>
      <div className="py-10 space-y-8">
        {/* Header */}
        <div className={!result && !loading ? "text-center max-w-xl mx-auto" : ""}>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
            ATS Checker
          </h1>
          <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
            Upload a PDF resume to evaluate ATS compatibility, keyword coverage, and structure.
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <AnalysisLoadingState
            step={loadingStep}
            elapsedSeconds={elapsedSeconds}
            fileName={file?.name}
          />
        )}

        {/* Upload State */}
        {!loading && !result && (
          <div className="max-w-lg mx-auto p-6 sm:p-7 rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/[0.1] shadow-xl shadow-black/20 space-y-5">
            <label className="group block border border-dashed border-zinc-700 hover:border-zinc-500 rounded-2xl p-9 text-center cursor-pointer bg-white/[0.015] hover:bg-white/[0.03] transition-all duration-200">
              <input
                type="file"
                accept="application/pdf"
                className="sr-only"
                onChange={handleFileChange}
              />
              <div className="w-12 h-12 mx-auto rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-zinc-300 group-hover:text-white mb-4 transition-colors">
                {file ? <FiFileText size={22} /> : <FiUploadCloud size={22} />}
              </div>
              <p className="text-sm font-medium text-zinc-200">
                {file ? file.name : "Click to upload your resume PDF"}
              </p>
              <p className="text-xs text-zinc-500 mt-1.5">PDF only, up to 5MB</p>
            </label>

            {error && (
              <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs flex items-center gap-2">
                <FiAlertCircle className="shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              onClick={handleUpload}
              disabled={loading || !file}
              className={`w-full py-3 px-4 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-all duration-200 ${
                loading || !file
                  ? "bg-zinc-800 text-zinc-500 cursor-not-allowed"
                  : "bg-white text-zinc-950 hover:bg-zinc-200 cursor-pointer shadow-sm"
              }`}
            >
              <span>Analyze Resume</span>
              <FiArrowRight size={14} />
            </button>
          </div>
        )}

        {/* Results State */}
        {!loading && result && (
          <div className="space-y-5">
            <button
              onClick={() => {
                setResult(null);
                setFile(null);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-medium text-zinc-300 hover:text-white hover:bg-white/[0.08] transition-all cursor-pointer"
            >
              <FiArrowLeft size={13} />
              <span>Analyze another resume</span>
            </button>

            {/* Score & Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="p-6 rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/[0.1] flex flex-col items-center justify-center text-center gap-4">
                <span className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                  ATS Score
                </span>
                {renderScoreRing(result.score)}
                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${
                    getScoreMeta(result.score).badge
                  }`}
                >
                  {getScoreMeta(result.score).label}
                </span>
              </div>

              <div className="md:col-span-2 p-6 rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/[0.1] flex flex-col justify-center">
                <span className="text-xs font-medium uppercase tracking-wider text-zinc-500 mb-2.5">
                  Summary
                </span>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {result.summary}
                </p>
              </div>
            </div>

            {/* Strengths & Weaknesses */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="p-6 rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/[0.1]">
                <h2 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                    <FiCheck size={13} />
                  </span>
                  Strengths
                </h2>
                <ul className="space-y-2.5">
                  {result.strengths?.map((str, idx) => (
                    <li key={idx} className="text-sm text-zinc-300 flex gap-2.5">
                      <span className="text-zinc-600 select-none">•</span>
                      <span>{str}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/[0.1]">
                <h2 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400">
                    <FiX size={13} />
                  </span>
                  Weaknesses
                </h2>
                <ul className="space-y-2.5">
                  {result.weaknesses?.map((weak, idx) => (
                    <li key={idx} className="text-sm text-zinc-300 flex gap-2.5">
                      <span className="text-zinc-600 select-none">•</span>
                      <span>{weak}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Improvements */}
              <div className="p-6 rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/[0.1]">
                <h2 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-white/[0.06] border border-white/10 flex items-center justify-center text-zinc-200">
                    <FiTrendingUp size={13} />
                  </span>
                  Suggested Improvements
                </h2>
                <ul className="space-y-2.5">
                  {result.improvements?.map((imp, idx) => (
                    <li key={idx} className="text-sm text-zinc-300 flex gap-2.5">
                      <span className="text-zinc-500 select-none">→</span>
                      <span>{imp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Missing Keywords */}
              <div className="p-6 rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/[0.1]">
                <h2 className="text-sm font-semibold text-white mb-4">
                  Missing Keywords
                </h2>
                <div className="flex flex-wrap gap-2">
                  {result.missingKeywords?.map((kw, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-white/[0.04] border border-white/[0.08] rounded-full text-xs text-zinc-300"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Project Reviews */}
            {result.projectReview && result.projectReview.length > 0 && (
              <div className="p-6 rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/[0.1] space-y-4">
                <h2 className="text-sm font-semibold text-white">
                  Project Review
                </h2>
                <div className="space-y-3">
                  {result.projectReview.map((project, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <h3 className="text-sm font-medium text-zinc-100">
                          {project.projectName}
                        </h3>
                        <span className="px-2.5 py-0.5 rounded-full text-xs bg-white/[0.06] text-zinc-300 border border-white/[0.08]">
                          {project.rating}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400 leading-relaxed">
                        {project.feedback}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Interview Questions */}
            {result.interviewQuestions && result.interviewQuestions.length > 0 && (
              <div className="p-6 rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/[0.1] space-y-4">
                <h2 className="text-sm font-semibold text-white">
                  Likely Screening Questions
                </h2>
                <div className="space-y-3">
                  {result.interviewQuestions.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]"
                    >
                      <p className="text-sm font-medium text-zinc-200 mb-1">
                        {item.question}
                      </p>
                      <p className="text-xs text-zinc-500">{item.reason}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </Layout>
  );
}
