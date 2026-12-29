import React, { useEffect, useMemo, useState } from "react";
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
    terminal: "vite build · 184ms · 0 errors · Ready",
    lines: [
      { parts: [{ t: "kw", v: "import" }, { t: "pl", v: " { " }, { t: "fn", v: "createApp" }, { t: "pl", v: " } " }, { t: "kw", v: "from" }, { t: "str", v: " '@pcs/core'" }] },
      { parts: [{ t: "cm", v: "// Build custom software that scales" }] },
      { parts: [{ t: "kw", v: "export const " }, { t: "fn", v: "launch" }, { t: "pl", v: " = " }, { t: "kw", v: "async" }, { t: "pl", v: " () => {" }] },
      { parts: [{ t: "pl", v: "  " }, { t: "kw", v: "const " }, { t: "var", v: "app" }, { t: "pl", v: " = " }, { t: "kw", v: "await " }, { t: "fn", v: "createApp" }, { t: "pl", v: "({" }] },
      { parts: [{ t: "pl", v: "    stack: " }, { t: "str", v: "'React · Node · Cloud'" }, { t: "pl", v: "," }] },
      { parts: [{ t: "pl", v: "    fast: " }, { t: "num", v: "true" }, { t: "pl", v: ", mode: " }, { t: "str", v: "'production'" }] },
      { parts: [{ t: "pl", v: "  });" }] },
      { parts: [{ t: "pl", v: "  " }, { t: "kw", v: "return " }, { t: "var", v: "app" }, { t: "pl", v: "." }, { t: "fn", v: "deploy" }, { t: "pl", v: "();" }] },
      { parts: [{ t: "pl", v: "};" }] },
    ],
  },
  {
    id: "api",
    file: "api.service.ts",
    terminal: "GET /v2/analytics 200 OK · 42ms · Secure",
    lines: [
      { parts: [{ t: "kw", v: "import" }, { t: "pl", v: " { " }, { t: "fn", v: "Router" }, { t: "pl", v: ", " }, { t: "fn", v: "auth" }, { t: "pl", v: " } " }, { t: "kw", v: "from" }, { t: "str", v: " 'pcs-api'" }] },
      { parts: [{ t: "cm", v: "// High-speed enterprise REST API" }] },
      { parts: [{ t: "kw", v: "const " }, { t: "var", v: "api" }, { t: "pl", v: " = " }, { t: "fn", v: "Router" }, { t: "pl", v: "();" }] },
      { parts: [{ t: "var", v: "api" }, { t: "pl", v: "." }, { t: "fn", v: "post" }, { t: "pl", v: "(" }, { t: "str", v: "'/sync'" }, { t: "pl", v: ", " }, { t: "fn", v: "auth" }, { t: "pl", v: ", " }, { t: "kw", v: "async" }, { t: "pl", v: " (req) => {" }] },
      { parts: [{ t: "pl", v: "  " }, { t: "kw", v: "const " }, { t: "var", v: "data" }, { t: "pl", v: " = " }, { t: "kw", v: "await " }, { t: "fn", v: "syncERP" }, { t: "pl", v: "(req);" }] },
      { parts: [{ t: "pl", v: "  " }, { t: "kw", v: "return " }, { t: "pl", v: "{ ok: " }, { t: "num", v: "true" }, { t: "pl", v: ", code: " }, { t: "num", v: "200" }, { t: "pl", v: " };" }] },
      { parts: [{ t: "pl", v: "});" }] },
      { parts: [{ t: "cm", v: "// 99.9% uptime on global cloud" }] },
    ],
  },
  {
    id: "cloud",
    file: "deploy.yml",
    terminal: "Pipeline #408 passed · Live on production",
    lines: [
      { parts: [{ t: "var", v: "pipeline" }, { t: "pl", v: ": " }, { t: "str", v: "pcs-cloud-release" }] },
      { parts: [{ t: "var", v: "stages" }, { t: "pl", v: ":" }] },
      { parts: [{ t: "pl", v: "  - " }, { t: "fn", v: "ui_audit" }, { t: "pl", v: ": " }, { t: "num", v: "passed" }] },
      { parts: [{ t: "pl", v: "  - " }, { t: "fn", v: "build_app" }, { t: "pl", v: ": " }, { t: "str", v: "'optimized'" }] },
      { parts: [{ t: "pl", v: "  - " }, { t: "fn", v: "security" }, { t: "pl", v: ": " }, { t: "num", v: "100%" }] },
      { parts: [{ t: "var", v: "deploy" }, { t: "pl", v: ":" }] },
      { parts: [{ t: "pl", v: "  cdn: " }, { t: "str", v: "'edge-global'" }] },
      { parts: [{ t: "pl", v: "  status: " }, { t: "num", v: "online" }] },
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
  pl: "text-slate-100/95",
};

const KEYBOARD_ROWS = [
  [
    { id: "1", label: "1" },
    { id: "2", label: "2" },
    { id: "3", label: "3" },
    { id: "4", label: "4" },
    { id: "5", label: "5" },
    { id: "6", label: "6" },
    { id: "7", label: "7" },
    { id: "8", label: "8" },
    { id: "9", label: "9" },
    { id: "0", label: "0" },
    { id: "-", label: "-" },
    { id: "=", label: "=" },
    { id: "BACKSPACE", label: "⌫", width: "w-[36px] sm:w-[44px]" },
  ],
  [
    { id: "TAB", label: "TAB", width: "w-[30px] sm:w-[38px]", small: true },
    { id: "Q", label: "Q" },
    { id: "W", label: "W" },
    { id: "E", label: "E" },
    { id: "R", label: "R" },
    { id: "T", label: "T" },
    { id: "Y", label: "Y" },
    { id: "U", label: "U" },
    { id: "I", label: "I" },
    { id: "O", label: "O" },
    { id: "P", label: "P" },
    { id: "[", label: "{" },
    { id: "]", label: "}" },
  ],
  [
    { id: "CAPS", label: "CAPS", width: "w-[34px] sm:w-[44px]", small: true },
    { id: "A", label: "A" },
    { id: "S", label: "S" },
    { id: "D", label: "D" },
    { id: "F", label: "F" },
    { id: "G", label: "G" },
    { id: "H", label: "H" },
    { id: "J", label: "J" },
    { id: "K", label: "K" },
    { id: "L", label: "L" },
    { id: ";", label: ";" },
    { id: "'", label: "'" },
    { id: "ENTER", label: "↵", width: "w-[38px] sm:w-[48px]" },
  ],
  [
    { id: "SHIFT", label: "SHIFT", width: "w-[44px] sm:w-[54px]", small: true },
    { id: "Z", label: "Z" },
    { id: "X", label: "X" },
    { id: "C", label: "C" },
    { id: "V", label: "V" },
    { id: "B", label: "B" },
    { id: "N", label: "N" },
    { id: "M", label: "M" },
    { id: ",", label: "," },
    { id: ".", label: "." },
    { id: "/", label: "/" },
    { id: "SHIFT", label: "SHIFT", width: "w-[44px] sm:w-[54px]", small: true },
  ],
  [
    { id: "CTRL", label: "CTRL", width: "w-[34px] sm:w-[42px]", small: true },
    { id: "CMD", label: "⌘", width: "w-[30px] sm:w-[36px]" },
    { id: "SPACE", label: "SPACE", width: "flex-[5]", small: true },
    { id: "ALT", label: "ALT", width: "w-[30px] sm:w-[36px]", small: true },
    { id: "←", label: "‹", width: "w-[24px] sm:w-[28px]" },
    { id: "→", label: "›", width: "w-[24px] sm:w-[28px]" },
  ],
];

const CHAR_TO_KEYS = {
  " ": ["SPACE"],
  "\n": ["ENTER"],
  "{": ["SHIFT", "["],
  "}": ["SHIFT", "]"],
  "(": ["SHIFT", "9"],
  ")": ["SHIFT", "0"],
  ":": ["SHIFT", ";"],
  '"': ["SHIFT", "'"],
  ">": ["SHIFT", "."],
  "<": ["SHIFT", ","],
  "@": ["SHIFT", "2"],
  "#": ["SHIFT", "3"],
  "%": ["SHIFT", "5"],
  "_": ["SHIFT", "-"],
  "+": ["SHIFT", "="],
  "!": ["SHIFT", "1"],
  "·": ["."],
};

function getPressedKeysForChar(ch) {
  if (!ch) return [];
  if (CHAR_TO_KEYS[ch]) return CHAR_TO_KEYS[ch];
  if (/[A-Z]/.test(ch)) return ["SHIFT", ch];
  const upper = ch.toUpperCase();
  return [upper];
}

export default function HeroCodeLaptop3D({ containerRef }) {
  const [tabIdx, setTabIdx] = useState(0);
  const [visibleChars, setVisibleChars] = useState(0);
  const [activeKeyIds, setActiveKeyIds] = useState([]);
  const [manualKeyId, setManualKeyId] = useState(null);
  const [tilt, setTilt] = useState({ rx: 3, ry: -6 });

  const activeTab = CODE_TABS[tabIdx];

  // Build flat string including line breaks so typing triggers ENTER smoothly
  const flatText = useMemo(
    () =>
      activeTab.lines
        .map((line) => line.parts.map((p) => p.v).join(""))
        .join("\n"),
    [activeTab]
  );

  // Smooth character-by-character typing synced with physical QWERTY key glow
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setVisibleChars(flatText.length);
      setActiveKeyIds([]);
      return;
    }

    setVisibleChars(0);
    let current = 0;
    let switchTimer = null;
    let releaseTimer = null;

    const typeTimer = window.setInterval(() => {
      if (current >= flatText.length) {
        setActiveKeyIds([]);
        window.clearInterval(typeTimer);
        switchTimer = window.setTimeout(() => {
          setTabIdx((prev) => (prev + 1) % CODE_TABS.length);
        }, 2800);
        return;
      }

      const ch = flatText[current];
      current += 1;
      setVisibleChars(current);

      const keys = getPressedKeysForChar(ch);
      setActiveKeyIds(keys);
      if (releaseTimer) window.clearTimeout(releaseTimer);
      releaseTimer = window.setTimeout(() => {
        setActiveKeyIds([]);
      }, 95);
    }, 68);

    return () => {
      window.clearInterval(typeTimer);
      if (switchTimer) window.clearTimeout(switchTimer);
      if (releaseTimer) window.clearTimeout(releaseTimer);
    };
  }, [tabIdx, flatText]);

  // Bonus: pressing keys on the user's real keyboard flashes the 3D laptop keyboard too!
  useEffect(() => {
    let clearTimer = null;
    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      const keyName =
        e.key === " "
          ? "SPACE"
          : e.key === "Enter"
            ? "ENTER"
            : e.key === "Backspace"
              ? "BACKSPACE"
              : e.key === "Tab"
                ? "TAB"
                : e.key === "Shift"
                  ? "SHIFT"
                  : e.key.toUpperCase();
      setManualKeyId(keyName);
      if (clearTimer) window.clearTimeout(clearTimer);
      clearTimer = window.setTimeout(() => setManualKeyId(null), 160);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (clearTimer) window.clearTimeout(clearTimer);
    };
  }, []);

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
        rx: -(ny * 7) + 2,
        ry: nx * 11 - 5,
      });
    };

    const handleLeave = () => {
      setTilt({ rx: 3, ry: -6 });
    };

    el.addEventListener("pointermove", handleMove);
    el.addEventListener("pointerleave", handleLeave);
    return () => {
      el.removeEventListener("pointermove", handleMove);
      el.removeEventListener("pointerleave", handleLeave);
    };
  }, [containerRef]);

  // Slice visibleChars cleanly across syntax-highlighted lines (counting \n between lines)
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

    // Account for newline character after this line
    if (lIdx < activeTab.lines.length - 1 && remaining > 0) {
      remaining -= 1;
      if (remaining === 0) {
        isCursorLine = true;
      }
    }

    const showEndCursor =
      visibleChars >= flatText.length && lIdx === activeTab.lines.length - 1;

    return { lIdx, lineChars, isCursorLine: isCursorLine || showEndCursor };
  });

  const lastTypedChar = visibleChars > 0 ? flatText[visibleChars - 1] : "";
  const lastTypedDisplay =
    lastTypedChar === "\n"
      ? "ENTER ↵"
      : lastTypedChar === " "
        ? "SPACE"
        : lastTypedChar || "READY";

  const flashKeyClick = (id) => {
    setManualKeyId(id);
    window.setTimeout(() => {
      setManualKeyId((prev) => (prev === id ? null : prev));
    }, 180);
  };

  return (
    <div className="relative mx-auto w-full max-w-[565px] select-none py-4 [perspective:1350px] sm:py-6 lg:mr-0">
      {/* Orbital ambient glow behind the 3D laptop */}
      <div
        className="pointer-events-none absolute -inset-2 rounded-full bg-gradient-to-tr from-[#1d5eff]/30 via-[#00d4ff]/20 to-transparent blur-3xl"
        aria-hidden="true"
      />

      {/* Interactive 3D Transform Rig */}
      <div
        className="relative mx-auto w-full transition-transform duration-300 ease-out [transform-style:preserve-3d]"
        style={{ transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }}
      >
        <div className="animate-float-slow mx-auto w-[94%] [transform-style:preserve-3d]">
          {/* ===== FLOATING Z-DEPTH BADGES (strictly outside code screen & keyboard!) ===== */}

          {/* Top Left — Full-Stack */}
          <div className="absolute -left-3 -top-7 z-30 hidden items-center gap-2 rounded-2xl border border-white/25 bg-[#061848]/90 px-3 py-2 text-white shadow-[0_18px_36px_-12px_rgba(3,18,52,0.65)] backdrop-blur-md [transform:translateZ(48px)] xl:flex">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#1d5eff] to-[#00d4ff] text-white">
              <Code2 size={14} />
            </span>
            <div>
              <div className="text-[10.5px] font-bold leading-tight">Full-Stack</div>
              <div className="text-[9.5px] text-cyan-200/80">React · Node · AI</div>
            </div>
          </div>

          {/* Top Right — Cloud Ready */}
          <div className="absolute -right-2.5 -top-[30px] z-30 hidden items-center gap-2 rounded-2xl border border-cyan-300/35 bg-white/95 px-3 py-2 text-[#061848] shadow-[0_18px_36px_-14px_rgba(6,24,72,0.4)] backdrop-blur-md [transform:translateZ(56px)] sm:flex">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#e6f3ff] text-[#1d5eff]">
              <Cloud size={14} />
            </span>
            <div>
              <div className="flex items-center gap-1 text-[10.5px] font-bold leading-tight text-[#07163b]">
                Cloud Ready
                <TrendingUp size={10} className="text-emerald-500" />
              </div>
              <div className="text-[9.5px] font-semibold text-emerald-600">
                99.9% Uptime
              </div>
            </div>
          </div>

          {/* Outer Right Edge — API Speed (zero screen overlap) */}
          <div className="absolute left-[calc(100%+12px)] top-[120px] z-30 hidden items-center gap-1.5 whitespace-nowrap rounded-full border border-emerald-300/40 bg-[#051a3f]/95 px-3 py-1.5 text-white shadow-[0_16px_32px_-12px_rgba(0,18,52,0.65)] backdrop-blur-md [transform:translateZ(42px)] 2xl:flex">
            <ShieldCheck size={13} className="text-emerald-400" />
            <span className="text-[10.5px] font-semibold">API · 42ms</span>
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          </div>

          {/* Outer Left Edge — Custom SaaS (zero screen overlap) */}
          <div className="absolute right-[calc(100%+12px)] top-[130px] z-30 hidden items-center gap-1.5 whitespace-nowrap rounded-full border border-white/25 bg-white/95 px-3 py-1.5 text-[#061848] shadow-[0_14px_28px_-12px_rgba(6,24,72,0.35)] [transform:translateZ(42px)] 2xl:flex">
            <Cpu size={12} className="text-[#1d5eff]" />
            <span className="text-[10px] font-bold">Custom ERP &amp; SaaS</span>
          </div>

          {/* ===== UNIBODY 3D LAPTOP CHASSIS (LID + FLUSH HINGE + KEYBOARD SHARE EXACT SAME WIDTH & PERSPECTIVE!) ===== */}
          <div className="relative w-full [transform-style:preserve-3d]">
            {/* LAPTOP LID / DISPLAY */}
            <div className="relative w-full origin-bottom rounded-t-[18px] border border-b-0 border-slate-400/45 bg-gradient-to-b from-[#23345c] via-[#0e1a36] to-[#081024] p-[8px] pb-[6px] shadow-[0_24px_55px_-22px_rgba(3,16,48,0.72),inset_0_1px_0_rgba(255,255,255,0.32)] [transform-style:preserve-3d] [transform:rotateX(-4deg)] sm:p-[10px] sm:pb-[7px]">
              {/* Camera notch dot */}
              <div className="mb-1 flex items-center justify-center">
                <span className="h-1.5 w-1.5 rounded-full bg-[#38f2ff]/70 shadow-[0_0_6px_rgba(56,242,255,0.9)]" />
              </div>

              {/* Inner Glowing IDE Screen */}
              <div className="relative overflow-hidden rounded-[10px] border border-cyan-300/25 bg-[#050d21] shadow-[inset_0_0_32px_rgba(29,94,255,0.2)]">
                {/* Diagonal Glass Glare Reflection */}
                <div
                  className="pointer-events-none absolute -right-12 -top-12 h-44 w-60 rotate-[28deg] bg-gradient-to-b from-white/[0.08] to-transparent"
                  aria-hidden="true"
                />

                {/* IDE Top Tab Bar */}
                <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#081430] px-3 py-1.5">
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
                              ? "border border-cyan-300/40 bg-[#1d5eff]/30 text-cyan-200"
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
                <div className="min-h-[164px] px-3 py-2.5 font-mono text-[10px] leading-[1.6] sm:min-h-[186px] sm:px-4 sm:py-3 sm:text-[11.5px]">
                  {renderedLines.map(({ lIdx, lineChars, isCursorLine }) => (
                    <div key={lIdx} className="flex items-start gap-2.5 sm:gap-3">
                      <span className="w-4 shrink-0 select-none text-right text-slate-500/70">
                        {lIdx + 1}
                      </span>
                      <div className="min-w-0 whitespace-pre-wrap break-all">
                        {lineChars}
                        {isCursorLine && (
                          <span className="ml-0.5 inline-block h-[12px] w-[6px] translate-y-[2px] animate-pulse rounded-[1px] bg-[#38f2ff] shadow-[0_0_8px_#38f2ff]" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Integrated Terminal Status Bar */}
                <div className="flex items-center justify-between gap-2 border-t border-white/10 bg-[#07132c] px-3 py-1.5 font-mono text-[9.5px] sm:text-[10px]">
                  <div className="flex min-w-0 items-center gap-1.5 text-cyan-200/85">
                    <Terminal size={11} className="shrink-0 text-[#38f2ff]" />
                    <span className="truncate">{activeTab.terminal}</span>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    {/* Live Active Key Echo Chip */}
                    <span className="inline-flex min-w-[44px] items-center justify-center rounded border border-cyan-300/40 bg-[#00e5ff]/15 px-1.5 py-0.5 text-[9px] font-bold text-[#38f2ff] shadow-[0_0_10px_rgba(0,229,255,0.28)]">
                      {lastTypedDisplay}
                    </span>
                    <CheckCircle2 size={12} className="text-emerald-400" />
                  </div>
                </div>
              </div>
            </div>

            {/* FLUSH CYLINDRICAL UNIBODY HINGE SEAM (locks lid & deck edge-to-edge) */}
            <div className="relative z-20 -my-[1px] flex w-full items-center justify-center bg-gradient-to-b from-[#071127] via-[#1c2d52] to-[#9ab3d8] px-3">
              <div className="h-[6px] w-[78%] rounded-full bg-gradient-to-b from-[#040914] via-[#1b2b4d] to-[#0a1326] shadow-[inset_0_1px_1px_rgba(255,255,255,0.18)]" />
            </div>

            {/* ATTACHED 3D BACKLIT QWERTY KEYBOARD DECK (exact same width, origin-top, shared perspective!) */}
            <div className="relative w-full origin-top rounded-b-[20px] border border-t-0 border-b-[9px] border-x-slate-300/75 border-b-[#6c86b3] bg-gradient-to-b from-[#d8e5f7] via-[#b8cce8] to-[#93add4] px-2.5 pb-2.5 pt-2 shadow-[0_28px_52px_-12px_rgba(3,18,52,0.62),inset_0_3px_6px_rgba(12,28,64,0.22),inset_0_-2px_0_rgba(255,255,255,0.55)] [transform:rotateX(38deg)] sm:px-4 sm:pb-3 sm:pt-2.5">
              {/* Screen light bounce across top edge of keyboard */}
              <div
                className="pointer-events-none absolute inset-x-8 top-0 h-6 rounded-full bg-cyan-300/40 blur-md"
                aria-hidden="true"
              />

              {/* Recessed Dark Keyboard Well */}
              <div className="relative mx-auto flex flex-col gap-[3px] rounded-xl border border-slate-900/60 bg-gradient-to-b from-[#071127] via-[#0b1836] to-[#081229] p-1.5 shadow-[inset_0_4px_12px_rgba(0,0,0,0.65)] sm:gap-[4px] sm:p-2">
                {KEYBOARD_ROWS.map((row, rIdx) => (
                  <div key={rIdx} className="flex w-full justify-between gap-[3px] sm:gap-[4px]">
                    {row.map((keyObj, kIdx) => {
                      const isPressed =
                        activeKeyIds.includes(keyObj.id) ||
                        manualKeyId === keyObj.id;

                      return (
                        <button
                          key={`${keyObj.id}-${kIdx}`}
                          type="button"
                          tabIndex={-1}
                          onClick={() => flashKeyClick(keyObj.id)}
                          aria-label={`Key ${keyObj.label}`}
                          className={`relative flex h-[17px] items-center justify-center rounded-[4px] border font-mono font-bold transition-all duration-75 sm:h-[21px] ${
                            keyObj.width ? keyObj.width : "flex-1"
                          } ${
                            keyObj.small
                              ? "text-[6.5px] tracking-wider sm:text-[7.5px]"
                              : "text-[7.5px] sm:text-[9px]"
                          } ${
                            isPressed
                              ? "translate-y-[2px] scale-[0.94] border-[#b6fbff] bg-gradient-to-b from-[#6ef7ff] via-[#00e5ff] to-[#00a6d6] text-[#04152e] shadow-[0_0_16px_rgba(0,229,255,0.95),0_0_26px_rgba(29,94,255,0.75)]"
                              : "border-cyan-200/15 bg-gradient-to-b from-[#1f3159] to-[#111e3d] text-cyan-100/80 shadow-[0_2px_0_#040914,inset_0_1px_0_rgba(255,255,255,0.12)] hover:border-cyan-300/45 hover:text-white"
                          }`}
                        >
                          {keyObj.label}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>

              {/* Glass Trackpad + Subtle Thumb Notch */}
              <div className="mx-auto mt-2 h-5 w-20 rounded-md border border-slate-500/35 bg-gradient-to-b from-[#e6eef9]/85 to-[#c1d2eb]/80 shadow-inner sm:h-6 sm:w-28" />
              <div
                className="mx-auto -mb-2.5 mt-1 h-[3px] w-16 rounded-t-full bg-[#4a6491]/55 sm:-mb-3 sm:w-20"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Floor Glowing Reflection */}
      <div
        className="pointer-events-none mx-auto mt-1 h-6 w-[74%] rounded-full bg-cyan-400/35 blur-2xl"
        aria-hidden="true"
      />
    </div>
  );
}
