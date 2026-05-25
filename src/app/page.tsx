"use client";

import { useState, useRef, useCallback } from "react";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
} from "recharts";
import { useReactToPrint } from "react-to-print";
import {
  FileText,
  Sparkles,
  Download,
  BriefcaseBusiness,
  UserRound,
  ShieldCheck,
  TrendingUp,
  TriangleAlert,
} from "lucide-react";
import { analyzeGap, type SkillResult } from "@/lib/analyzer";

const LEVEL_VALUE: Record<string, number> = { High: 100, Medium: 55, Low: 10 };

const BADGE_STYLES: Record<string, string> = {
  High: "bg-emerald-500/15 text-emerald-300 border border-emerald-500/25",
  Medium: "bg-amber-400/15 text-amber-300 border border-amber-400/25",
  Low: "bg-rose-500/15 text-rose-300 border border-rose-500/25",
};

const BADGE_ICON: Record<string, React.ReactNode> = {
  High: <ShieldCheck size={13} className="mr-1 inline-block" />,
  Medium: <TrendingUp size={13} className="mr-1 inline-block" />,
  Low: <TriangleAlert size={13} className="mr-1 inline-block" />,
};

const GLASS_CARD =
  "rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.36),inset_0_1px_0_rgba(255,255,255,0.06)]";

export default function Home() {
  const [jd, setJd] = useState("");
  const [cv, setCv] = useState("");
  const [results, setResults] = useState<SkillResult[]>([]);
  const [analyzed, setAnalyzed] = useState(false);
  const reportRef = useRef<HTMLDivElement>(null);

  const handleAnalyze = useCallback(() => {
    const res = analyzeGap(jd, cv);
    setResults(res);
    setAnalyzed(true);
  }, [jd, cv]);

  const handlePrint = useReactToPrint({
    contentRef: reportRef,
    documentTitle: "SkillAlign Gap Report",
  });

  const radarData = results.map((r) => ({
    skill: r.name,
    value: LEVEL_VALUE[r.level],
  }));

  const canAnalyze = jd.trim().length > 20 && cv.trim().length > 20;

  return (
    <div className="min-h-screen">
      <div ref={reportRef}>
        {/* Header */}
        <header className="w-full pt-14 pb-8 px-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-[0_0_20px_rgba(139,92,246,0.5)]">
              <Sparkles size={20} className="text-white" />
            </div>
            <h1
              className="text-5xl font-semibold tracking-tight"
              style={{
                fontFamily: "var(--font-cormorant), 'Cormorant Garamond', serif",
                background: "linear-gradient(135deg, #e0d7ff 0%, #a78bfa 45%, #818cf8 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              SkillAlign
            </h1>
          </div>
          <p
            className="text-sm tracking-widest uppercase text-white/30 mt-1"
            style={{ fontFamily: "var(--font-dm-sans), sans-serif", letterSpacing: "0.18em" }}
          >
            Private · Browser-only · Instant analysis
          </p>
        </header>

        {/* Input Section */}
        <section className="max-w-6xl mx-auto px-6 pb-8 print:hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className={GLASS_CARD + " p-6"}>
              <div className="flex items-center gap-2 mb-4">
                <BriefcaseBusiness size={17} className="text-violet-400" />
                <h2
                  className="text-xl font-semibold text-white/90"
                  style={{ fontFamily: "var(--font-cormorant), serif" }}
                >
                  Job Description
                </h2>
              </div>
              <textarea
                value={jd}
                onChange={(e) => setJd(e.target.value)}
                placeholder="Paste the full job description here…"
                className="w-full h-56 rounded-xl bg-white/[0.03] border border-white/[0.07]
                           text-white/80 text-sm leading-relaxed p-4 resize-none
                           placeholder:text-white/20 focus:outline-none focus:ring-2
                           focus:ring-violet-500/30 focus:border-violet-500/30 transition-all"
                style={{ fontFamily: "var(--font-dm-sans), sans-serif" }}
              />
            </div>

            <div className={GLASS_CARD + " p-6"}>
              <div className="flex items-center gap-2 mb-4">
                <UserRound size={17} className="text-violet-400" />
                <h2
                  className="text-xl font-semibold text-white/90"
                  style={{ fontFamily: "var(--font-cormorant), serif" }}
                >
                  Your CV / Resume
                </h2>
              </div>
              <textarea
                value={cv}
                onChange={(e) => setCv(e.target.value)}
                placeholder="Paste your CV or resume text here…"
                className="w-full h-56 rounded-xl bg-white/[0.03] border border-white/[0.07]
                           text-white/80 text-sm leading-relaxed p-4 resize-none
                           placeholder:text-white/20 focus:outline-none focus:ring-2
                           focus:ring-violet-500/30 focus:border-violet-500/30 transition-all"
                style={{ fontFamily: "var(--font-dm-sans), sans-serif" }}
              />
            </div>
          </div>

          <div className="flex justify-center mt-8">
            <button
              onClick={handleAnalyze}
              disabled={!canAnalyze}
              className="group relative flex items-center gap-2 px-9 py-3.5 rounded-full
                         bg-gradient-to-r from-violet-600 to-indigo-600
                         text-white font-medium text-sm tracking-wide
                         shadow-[0_0_28px_rgba(124,58,237,0.45)]
                         hover:shadow-[0_0_40px_rgba(124,58,237,0.65)]
                         hover:from-violet-500 hover:to-indigo-500
                         active:scale-[0.97]
                         disabled:opacity-30 disabled:cursor-not-allowed disabled:shadow-none
                         transition-all duration-200"
              style={{ fontFamily: "var(--font-dm-sans), sans-serif" }}
            >
              <span className="absolute inset-0 rounded-full bg-gradient-to-b from-white/15 to-transparent pointer-events-none" />
              <FileText size={16} className="group-hover:rotate-3 transition-transform relative z-10" />
              <span className="relative z-10">Analyze Gap</span>
            </button>
          </div>
        </section>

        {/* Results */}
        {analyzed && results.length > 0 && (
          <section className="max-w-6xl mx-auto px-6 pb-16">
            <div className="hidden print:block mb-8 text-center">
              <h2
                className="text-2xl font-bold"
                style={{ fontFamily: "var(--font-cormorant), serif", color: "#1e1b4b" }}
              >
                Gap Analysis Report
              </h2>
              <p className="text-xs mt-1" style={{ color: "#6b7280" }}>
                Generated by SkillAlign
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
              <div className={GLASS_CARD + " lg:col-span-3 p-8"}>
                <h3
                  className="text-2xl font-semibold text-white/90 mb-6"
                  style={{ fontFamily: "var(--font-cormorant), serif" }}
                >
                  Skill Radar
                </h3>
                <ResponsiveContainer width="100%" height={360}>
                  <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                    <PolarGrid stroke="rgba(255,255,255,0.08)" radialLines={false} />
                    <PolarAngleAxis
                      dataKey="skill"
                      tick={{
                        fill: "rgba(255,255,255,0.55)",
                        fontSize: 12,
                        fontFamily: "var(--font-dm-sans), sans-serif",
                      }}
                      stroke="rgba(255,255,255,0.06)"
                    />
                    <Radar
                      name="Match"
                      dataKey="value"
                      stroke="#A78BFA"
                      strokeWidth={2}
                      fill="#7C3AED"
                      fillOpacity={0.2}
                      dot={{ r: 4, fill: "#A78BFA", stroke: "#08081A", strokeWidth: 2 }}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              <div className={GLASS_CARD + " lg:col-span-2 p-8"}>
                <h3
                  className="text-2xl font-semibold text-white/90 mb-6"
                  style={{ fontFamily: "var(--font-cormorant), serif" }}
                >
                  Skill Summary
                </h3>
                <ul className="space-y-5">
                  {results.map((r) => (
                    <li key={r.name} className="flex items-center justify-between gap-3">
                      <div>
                        <p
                          className="text-white/85 font-medium text-sm"
                          style={{ fontFamily: "var(--font-dm-sans), sans-serif" }}
                        >
                          {r.name}
                        </p>
                        <p
                          className="text-white/30 text-xs mt-0.5"
                          style={{ fontFamily: "var(--font-dm-sans), sans-serif" }}
                        >
                          {r.category}
                        </p>
                      </div>
                      <span
                        className={`inline-flex items-center flex-shrink-0 text-xs font-semibold px-3 py-1 rounded-full ${BADGE_STYLES[r.level]}`}
                        style={{ fontFamily: "var(--font-dm-sans), sans-serif" }}
                      >
                        {BADGE_ICON[r.level]}
                        {r.level}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}

        {/* Empty state */}
        {analyzed && results.length === 0 && (
          <section className="max-w-6xl mx-auto px-6 pb-16 text-center">
            <div className={GLASS_CARD + " p-12"}>
              <FileText size={40} className="mx-auto text-white/20 mb-4" />
              <p
                className="text-white/40 text-sm"
                style={{ fontFamily: "var(--font-dm-sans), sans-serif" }}
              >
                No matching skills found. Try pasting a more detailed job description.
              </p>
            </div>
          </section>
        )}
      </div>

      {/* Export Button */}
      {analyzed && results.length > 0 && (
        <div className="flex justify-center pb-16 print:hidden">
          <button
            onClick={() => handlePrint()}
            className="group flex items-center gap-2 px-8 py-3.5 rounded-full
                       border border-white/[0.12] text-white/60 font-medium text-sm tracking-wide
                       bg-white/[0.04] backdrop-blur-sm
                       hover:border-violet-500/40 hover:text-white/90 hover:bg-white/[0.07]
                       active:scale-[0.97] transition-all duration-200"
            style={{ fontFamily: "var(--font-dm-sans), sans-serif" }}
          >
            <Download size={16} className="group-hover:-translate-y-0.5 transition-transform" />
            Export Report
          </button>
        </div>
      )}

      {/* Footer */}
      <footer className="text-center pb-10 print:hidden">
        <p
          className="text-white/20 text-xs tracking-widest uppercase"
          style={{ fontFamily: "var(--font-dm-sans), sans-serif", letterSpacing: "0.15em" }}
        >
          All analysis runs locally · No data is sent anywhere
        </p>
      </footer>
    </div>
  );
}
