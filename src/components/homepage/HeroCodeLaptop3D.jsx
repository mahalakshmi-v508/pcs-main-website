import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  Cloud,
  Code2,
  Cpu,
  ShieldCheck,
  Terminal,
  TrendingUp,
} from "lucide-react";

const CODE_TABS = [
  {
    id: "app",
    file: "SolutionApp.tsx",
    badge: "Web Platform",
    terminal: "vite build · 184ms · 0 errors · Ready",
    lines: [
      { parts: [{ t: "kw", v: "import" }, { t: "pl", v: " { " }, { t: "fn", v: "createPlatform" }, { t: "pl", v: " } " }, { t: "kw", v: "from" }, { t: "str", v: " '@pcs/core'" }] },
      { parts: [{ t: "cm", v: "// Launch custom software for scale" }] },
      { parts: [{ t: "kw", v: "export const " }, { t: "fn", v: "launchSolution" }, { t: "pl", v: " = " }, { t: "kw", v: "async" }, { t: "pl", v: " () => {" }] },
      { parts: [{ t: "pl", v: "  " }, { t: "kw", v: "const " }, { t: "var", v: "app" }, { t: "pl", v: " = " }, { t: "kw", v: "await " }, { t: "fn", v: "createPlatform" }, { t: "pl", v: "({" }] },
      { parts: [{ t: "pl", v: "    stack: " }, { t: "str", v: "'React · Node · Cloud'" }, { t: "pl", v: "," }] },
      { parts: [{ t: "pl", v: "    security: " }, { t: "num", v: "true" }, { t: "pl", v: ", speed: " }, { t: "str", v: "'60fps'" }] },
      { parts: [{ t: "pl", v: "  });" }] },
      { parts: [{ t: "pl", v: "  " }, { t: "kw", v: "return " }, { t: "var", v: "app" }, { t: "pl", v: "." }, { t: "fn", v: "deploy" }, { t: "pl", v: "({ region: " }, { t: "str", v: "'global'" }, { t: "pl", v: " });" }] },
      { parts: [{ t: "pl", v: "};" }] },
    ],
  },
  {
    id: "api",
    file: "api.service.ts",
    badge: "Backend API",
    terminal: "GET /v2/analytics 200 OK · 42ms · Encrypted",
    lines: [
      { parts: [{ t: "kw", v: "import" }, { t: "pl", v: " { " }, { t: "fn", v: "Router" }, { t: "pl", v: ", " }, { t: "fn", v: "secureAuth" }, { t: "pl", v: " } " }, { t: "kw", v: "from" }, { t: "str", v: " 'pcs-api'" }] },
      { parts: [{ t: "cm", v: "// High-availability microservice route" }] },
      { parts: [{ t: "kw", v: "export const " }, { t: "var", v: "api" }, { t: "pl", v: " = " }, { t: "fn", v: "Router" }, { t: "pl", v: "();" }] },
      { parts: [{ t: "var", v: "api" }, { t: "pl", v: "." }, { t: "fn", v: "post" }, { t: "pl", v: "(" }, { t: "str", v: "'/orders/sync'" }, { t: "pl", v: ", " }, { t: "fn", v: "secureAuth" }, { t: "pl", v: ", " }, { t: "kw", v: "async" }, { t: "pl", v: " (req) => {" }] },
      { parts: [{ t: "pl", v: "  " }, { t: "kw", v: "const " }, { t: "var", v: "result" }, { t: "pl", v: " = " }, { t: "kw", v: "await " }, { t: "fn", v: "syncERP" }, { t: "pl", v: "(req.body);" }] },
      { parts: [{ t: "pl", v: "  " }, { t: "kw", v: "return " }, { t: "pl", v: "{ status: " }, { t: "num", v: "200" }, { t: "pl", v: ", uptime: " }, { t: "str", v: "'99.9%'" }, { t: "pl", v: " };" }] },
      { parts: [{ t: "pl", v: "});" }] },
      { parts: [{ t: "cm", v: "// Auto-scaled across cloud nodes" }] },
    ],
  },
  {
    id: "cloud",
    file: "deploy.yml",
    badge: "Cloud CI/CD",
    terminal: "Pipeline #408 passed · Live on production",
    lines: [
      { parts: [{ t: "var", v: "pipeline" }, { t: "pl", v: ": " }, { t: "str", v: "pcs-production-release" }] },
      { parts: [{ t: "var", v: "stages" }, { t: "pl", v: ":" }] },
      { parts: [{ t: "pl", v: "  - " }, { t: "fn", v: "design_audit" }, { t: "pl", v: ": " }, { t: "num", v: "passed" }] },
      { parts: [{ t: "pl", v: "  - " }, { t: "fn", v: "build_bundle" }, { t: "pl", v: ": " }, { t: "str", v: "'optimized'" }] },
      { parts: [{ t: "pl", v: "  - " }, { t: "fn", v: "qa_security" }, { t: "pl", v: ": " }, { t: "num", v: "100%" }] },
      { parts: [{ t: "var", v: "deploy" }, { t: "pl", v: ":" }] },
      { parts: [{ t: "pl", v: "  cdn: " }, { t: "str", v: "'edge-global'" }] },
      { parts: [{ t: "pl", v: "  health: " }, { t: "num", v: "online" }, { t: "pl", v: " · ssl: " }, { t: "num", v: "active" }] },
    ],
  },
];

const TOKEN_CLASS = {
  kw: "text-[#7dd3fc]",
  fn: "text-[#38f2ff]",
  str: "text-[#6ee7b7]",
  var: "text-[#c4b5fd]",
  num: "text-[#fcd34d]",
  cm: "text-slate-400/80 italic",
  pl: "text-slate-100/90",
};

const KEY_ROWS = [13, 12, 11, 9];

export default function HeroCodeLaptop3D({ containerRef }) {
  const [tabIdx, setTabIdx] = useState(0);
  const [visibleChars, setVisibleChars] = useState(0);
  const [tilt, setTilt] = useState({ rx: 3, ry: -9 });

  const activeTab = CODE_TABS[tabIdx];
  const fullTextLength = activeTab.lines.reduce(
    (sum, line) => sum + line.parts.reduce((s, p) => s + p.v.length, 0),
    0
  );

  // Smooth auto-typing animation per active file tab
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setVisibleChars(fullTextLength);
      return;
    }

    setVisibleChars(0);
    let current = 0;
    let switchTimer = null;

    const typeTimer = window.setInterval(() => {
      current += 3;
      if (current >= fullTextLength) {
        setVisibleChars(fullTextLength);
        window.clearInterval(typeTimer);
        switchTimer = window.setTimeout(() => {
          setTabIdx((prev) => (prev + 1) % CODE_TABS.length);
        }, 3200);
      } else {
        setVisibleChars(current);
      }
    }, 28);

    return () => {
      window.clearInterval(typeTimer);
      if (switchTimer) window.clearTimeout(switchTimer);
    };
  }, [tabIdx, fullTextLength]);

  // Interactive 3D parallax tracking mouse inside hero section
  useEffect(() => {
    const el = containerRef?.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const handleMove = (e) => {
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      setTilt({
        rx: -(ny * 9) + 2,
        ry: nx * 13 - 6,
      });
    };

    const handleLeave = () => {
      setTilt({ rx: 3, ry: -9 });
    };

    el.addEventListener("pointermove", handleMove);
    el.addEventListener("pointerleave", handleLeave);
    return () => {
      el.removeEventListener("pointermove", handleMove);
      el.removeEventListener("pointerleave", handleLeave);
    };
  }, [containerRef]);

  // Slice characters cleanly across syntax-highlighted lines
  let remaining = visibleChars;
  const renderedLines = activeTab.lines.map((line, lIdx) => {
    const lineChars = [];
    let isCursorLine = false;

    for (let pIdx = 0; pIdx < line.parts.length; pIdx++) {
      const part = line.parts[pIdx];
      if (remaining <= 0) break;
      if (remaining >= part.v.length) {
        lineChars.push(
          <span key={pIdx} className={TOKEN_CLASS[part.t]}>
            {part.v}
          </span>
        );
        remaining -= part.v.length;
      } else {
        lineChars.push(
          <span key={pIdx} className={TOKEN_CLASS[part.t]}>
            {part.v.slice(0, remaining)}
          </span>
        );
        remaining = 0;
        isCursorLine = true;
      }
    }

    const showEndCursor =
      visibleChars >= fullTextLength && lIdx === activeTab.lines.length - 1;

    return { lIdx, lineChars, isCursorLine: isCursorLine || showEndCursor };
  });

  return (
    <div
      className="relative mx-auto w-full max-w-[540px] select-none py-6 sm:py-8 lg:mr-0"
      style={{ perspective: "1450px" }}
    >
      {/* Orbital ambient rings behind the 3D laptop */}
      <div
        className="pointer-events-none absolute inset-x-4 bottom-2 top-8 rounded-full border border-cyan-300/25"
        style={{
          transform: "rotateX(72deg) scale(1.06)",
          boxShadow: "0 0 60px rgba(0, 212, 255, 0.25)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -inset-2 rounded-full bg-gradient-to-tr from-[#1d5eff]/25 via-[#00d4ff]/15 to-transparent blur-3xl"
        aria-hidden="true"
      />

      {/* Interactive 3D Transform Rig */}
      <div
        className="relative mx-auto w-full transition-transform duration-300 ease-out"
        style={{
          transformStyle: "preserve-3d",
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
      >
        {/* 3D Floating Gentle Bob Container */}
        <div className="animate-float-slow" style={{ transformStyle: "preserve-3d" }}>
          {/* Floating Z-Depth Card — Top Left: Full-Stack Code */}
          <div
            className="hidden sm:flex items-center gap-2.5 rounded-2xl border border-white/25 bg-[#061848]/80 px-3.5 py-2.5 text-white shadow-[0_18px_40px_-14px_rgba(3,18,52,0.65)] backdrop-blur-md"
            style={{
              position: "absolute",
              left: "-26px",
              top: "20px",
              transform: "translateZ(56px)",
              zIndex: 30,
            }}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#1d5eff] to-[#00d4ff] text-white shadow-inner">
              <Code2 size={16} />
            </span>
            <div>
              <div className="text-[11px] font-bold leading-tight">Full-Stack</div>
              <div className="text-[10px] text-cyan-200/80">React · Node · AI</div>
            </div>
          </div>

          {/* Floating Z-Depth Card — Top Right: Cloud Uptime */}
          <div
            className="hidden sm:flex items-center gap-2.5 rounded-2xl border border-cyan-300/30 bg-white/95 px-3.5 py-2.5 text-[#061848] shadow-[0_20px_42px_-16px_rgba(6,24,72,0.42)] backdrop-blur-md"
            style={{
              position: "absolute",
              right: "-20px",
              top: "-18px",
              transform: "translateZ(72px)",
              zIndex: 30,
            }}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#e6f3ff] text-[#1d5eff]">
              <Cloud size={16} />
            </span>
            <div>
              <div className="flex items-center gap-1 text-[11px] font-bold leading-tight text-[#07163b]">
                Cloud Ready
                <TrendingUp size={11} className="text-emerald-500" />
              </div>
              <div className="text-[10px] font-semibold text-emerald-600">
                99.9% Uptime
              </div>
            </div>
          </div>

          {/* Floating Z-Depth Card — Bottom Right: API Speed */}
          <div
            className="hidden sm:flex items-center gap-2 rounded-full border border-emerald-300/40 bg-[#051a3f]/90 px-3.5 py-2 text-white shadow-[0_18px_36px_-12px_rgba(0,18,52,0.65)] backdrop-blur-md"
            style={{
              position: "absolute",
              right: "-14px",
              bottom: "58px",
              transform: "translateZ(64px)",
              zIndex: 30,
            }}
          >
            <ShieldCheck size={14} className="text-emerald-400" />
            <span className="text-[11px] font-semibold">API · 42ms</span>
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          </div>

          {/* Floating Z-Depth Chip — Bottom Left: Smart Engine */}
          <div
            className="hidden sm:flex items-center gap-2 rounded-full border border-white/25 bg-white/95 px-3 py-1.5 text-[#061848] shadow-[0_16px_32px_-12px_rgba(6,24,72,0.35)]"
            style={{
              position: "absolute",
              left: "-12px",
              bottom: "68px",
              transform: "translateZ(48px)",
              zIndex: 30,
            }}
          >
            <Cpu size={13} className="text-[#1d5eff]" />
            <span className="text-[10.5px] font-bold">Custom ERP &amp; SaaS</span>
          </div>

          {/* ===== LAPTOP LID / DISPLAY ===== */}
          <div
            className="relative mx-auto w-[92%] rounded-t-[20px] rounded-b-[8px] border border-slate-400/40 bg-gradient-to-b from-[#1e2d52] via-[#0d1833] to-[#081024] p-[9px] shadow-[0_32px_70px_-20px_rgba(3,16,48,0.72),inset_0_1px_0_rgba(255,255,255,0.28)] sm:p-[11px]"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Camera notch dot */}
            <div className="mb-1.5 flex items-center justify-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#38f2ff]/60 shadow-[0_0_6px_rgba(56,242,255,0.8)]" />
            </div>

            {/* Inner Glowing IDE Screen */}
            <div className="relative overflow-hidden rounded-[12px] border border-cyan-300/20 bg-[#050d21] shadow-[inset_0_0_30px_rgba(29,94,255,0.18)]">
              {/* Diagonal Glass Glare Reflection */}
              <div
                className="pointer-events-none absolute -right-12 -top-12 h-48 w-64 rotate-[28deg] bg-gradient-to-b from-white/[0.08] to-transparent"
                aria-hidden="true"
              />

              {/* IDE Top Tab Bar */}
              <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#081430] px-3 py-2">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                </div>

                {/* Clickable Code File Tabs */}
                <div className="flex min-w-0 items-center gap-1 overflow-x-auto">
                  {CODE_TABS.map((tab, idx) => {
                    const active = idx === tabIdx;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setTabIdx(idx)}
                        className={`shrink-0 rounded-md px-2 py-0.5 font-mono text-[9.5px] font-medium transition-all sm:text-[10.5px] ${
                          active
                            ? "border border-cyan-300/35 bg-[#1d5eff]/25 text-cyan-200"
                            : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                        }`}
                      >
                        {tab.file}
                      </button>
                    );
                  })}
                </div>

                <span className="hidden shrink-0 items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-emerald-300 sm:inline-flex">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  Live
                </span>
              </div>

              {/* Code Editor Body */}
              <div className="min-h-[188px] px-3 py-3 font-mono text-[10.5px] leading-[1.68] sm:min-h-[212px] sm:px-4 sm:py-3.5 sm:text-[12px]">
                {renderedLines.map(({ lIdx, lineChars, isCursorLine }) => (
                  <div key={lIdx} className="flex items-start gap-3">
                    <span className="w-4 shrink-0 select-none text-right text-slate-500/70">
                      {lIdx + 1}
                    </span>
                    <div className="min-w-0 whitespace-pre-wrap break-all">
                      {lineChars}
                      {isCursorLine && (
                        <span className="ml-0.5 inline-block h-[13px] w-[6px] translate-y-[2px] animate-pulse rounded-[1px] bg-[#38f2ff] shadow-[0_0_8px_#38f2ff]" />
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Integrated Terminal Status Bar */}
              <div className="flex items-center justify-between gap-2 border-t border-white/10 bg-[#07132c] px-3 py-2 font-mono text-[9.5px] sm:text-[10.5px]">
                <div className="flex min-w-0 items-center gap-1.5 text-cyan-200/85">
                  <Terminal size={12} className="shrink-0 text-[#38f2ff]" />
                  <span className="truncate">{activeTab.terminal}</span>
                </div>
                <CheckCircle2 size={13} className="shrink-0 text-emerald-400" />
              </div>
            </div>
          </div>

          {/* ===== 3D LAPTOP HINGE & METALLIC KEYBOARD DECK ===== */}
          <div className="relative mx-auto w-full" style={{ transformStyle: "preserve-3d" }}>
            {/* Hinge shadow */}
            <div className="mx-auto h-[5px] w-[88%] rounded-b-sm bg-gradient-to-b from-[#040914] to-[#1e2d4f]" />

            {/* Angled 3D Keyboard Base */}
            <div
              className="relative mx-auto w-[100%] origin-top rounded-b-[18px] rounded-t-[4px] border border-slate-300/60 bg-gradient-to-b from-[#c8d8f0] via-[#a7bddf] to-[#7d98c4] px-6 pb-3 pt-2 shadow-[0_24px_50px_-14px_rgba(3,18,52,0.58),inset_0_2px_4px_rgba(255,255,255,0.85)]"
              style={{
                transform: "rotateX(62deg) translateZ(1px)",
              }}
            >
              {/* Recessed Keyboard Well */}
              <div className="mx-auto flex flex-col gap-[4px] rounded-lg bg-[#0d1a38]/90 p-2 shadow-inner">
                {KEY_ROWS.map((count, rIdx) => (
                  <div key={rIdx} className="flex justify-center gap-[4px]">
                    {Array.from({ length: count }).map((_, kIdx) => (
                      <span
                        key={kIdx}
                        className={`h-[7px] rounded-[2px] border border-white/10 bg-gradient-to-b from-[#2a3f70] to-[#142347] ${
                          rIdx === KEY_ROWS.length - 1 && kIdx === 4
                            ? "w-16"
                            : "flex-1"
                        }`}
                      />
                    ))}
                  </div>
                ))}
              </div>

              {/* Glass Trackpad */}
              <div className="mx-auto mt-2 h-6 w-24 rounded-md border border-slate-500/35 bg-gradient-to-b from-[#dde7f6]/75 to-[#b6c9e6]/75 shadow-inner" />
            </div>

            {/* Metallic Front Edge Thickness */}
            <div
              className="mx-auto -mt-[28px] h-[9px] w-[96%] rounded-b-full bg-gradient-to-r from-[#5a73a3] via-[#dce8f9] to-[#4e6796] shadow-[0_18px_38px_-6px_rgba(0,180,255,0.5)]"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* Floor glowing reflection */}
      <div
        className="pointer-events-none mx-auto -mt-3 h-7 w-[78%] rounded-full bg-cyan-400/35 blur-2xl"
        aria-hidden="true"
      />
    </div>
  );
}
