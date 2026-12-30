import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Code2, Compass, Layers, Rocket } from "lucide-react";

import robotImg from "../assets/process-robot.png";
import rigBody from "../assets/robot-rig/body.png";
import rigFrontArm from "../assets/robot-rig/front-arm.png";
import rigFrontThigh from "../assets/robot-rig/front-thigh.png";
import rigFrontShin from "../assets/robot-rig/front-shin.png";
import rigBackThigh from "../assets/robot-rig/back-thigh.png";
import rigBackShin from "../assets/robot-rig/back-shin.png";

const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

const STEPS = [
  {
    num: "01",
    label: "01 / 04",
    title: "Discover & Frame",
    deliverable: "Product Roadmap",
    desc: "We align on business goals, target users, technical scope, and measurable success criteria before a single line is written.",
    cta: "Start Discovery",
    Icon: Compass,
    topGlow: "from-[#93c5fd]/85 via-[#38bdf8]/45 to-transparent",
    cardGlow:
      "hover:border-[#38bdf8]/60 hover:shadow-[0_24px_60px_-20px_rgba(56,189,248,0.4)]",
    iconBox:
      "from-[#1d5eff]/35 to-[#00b4d8]/20 text-[#7dd3fc] border-[#38bdf8]/35",
    eyebrowColor: "text-[#7dd3fc]",
    previewBg: "from-[#0c1d4a] via-[#10265c] to-[#0a1433]",
  },
  {
    num: "02",
    label: "02 / 04",
    title: "Architect & Design",
    deliverable: "UI System & Flows",
    desc: "Interactive wireframes, scalable system design, and sharp UI tokens engineered for speed, clarity, and brand authority.",
    cta: "View Process",
    Icon: Layers,
    topGlow: "from-[#5eead4]/85 via-[#22d3ee]/45 to-transparent",
    cardGlow:
      "hover:border-[#2dd4bf]/60 hover:shadow-[0_24px_60px_-20px_rgba(45,212,191,0.38)]",
    iconBox:
      "from-[#0d9488]/35 to-[#06b6d4]/20 text-[#5eead4] border-[#2dd4bf]/35",
    eyebrowColor: "text-[#5eead4]",
    previewBg: "from-[#0a233d] via-[#0c2e4a] to-[#09152e]",
  },
  {
    num: "03",
    label: "03 / 04",
    title: "Build & Validate",
    deliverable: "Production Release",
    desc: "Clean full-stack sprints with continuous staging reviews, performance checks, and thorough cross-device QA testing.",
    cta: "Explore Build",
    Icon: Code2,
    topGlow: "from-[#c4b5fd]/85 via-[#8b5cf6]/45 to-transparent",
    cardGlow:
      "hover:border-[#a78bfa]/65 hover:shadow-[0_24px_60px_-20px_rgba(139,92,246,0.44)]",
    iconBox:
      "from-[#6d28d9]/35 to-[#4f46e5]/20 text-[#c4b5fd] border-[#a78bfa]/35",
    eyebrowColor: "text-[#c4b5fd]",
    previewBg: "from-[#181648] via-[#211b59] to-[#0e0f30]",
  },
  {
    num: "04",
    label: "04 / 04",
    title: "Launch & Scale",
    deliverable: "Growth Support",
    desc: "Smooth cloud deployment, analytics instrumentation, SEO readiness, and long-term iteration as your business grows.",
    cta: "Launch With Us",
    Icon: Rocket,
    topGlow: "from-[#fbbf24]/85 via-[#f472b6]/45 to-transparent",
    cardGlow:
      "hover:border-[#f472b6]/60 hover:shadow-[0_24px_60px_-20px_rgba(244,114,182,0.4)]",
    iconBox:
      "from-[#db2777]/35 to-[#f59e0b]/20 text-[#fbcfe8] border-[#f472b6]/35",
    eyebrowColor: "text-[#f9a8d4]",
    previewBg: "from-[#281640] via-[#1c1a49] to-[#0c102f]",
  },
];

const STARS = [
  { x: 6, y: 18, s: 2 }, { x: 14, y: 42, s: 1.5 }, { x: 22, y: 12, s: 2.2 },
  { x: 31, y: 76, s: 1.5 }, { x: 39, y: 24, s: 1.8 }, { x: 48, y: 14, s: 1.5 },
  { x: 56, y: 82, s: 2 }, { x: 64, y: 20, s: 1.6 }, { x: 72, y: 68, s: 2 },
  { x: 81, y: 16, s: 2.2 }, { x: 88, y: 38, s: 1.5 }, { x: 94, y: 72, s: 1.8 },
  { x: 11, y: 86, s: 1.6 }, { x: 44, y: 62, s: 1.5 }, { x: 77, y: 48, s: 1.5 },
  { x: 91, y: 12, s: 2 },
];

export default function ProcessRobotScroll() {
  const navigate = useNavigate();
  const wrapperRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [autoPull, setAutoPull] = useState(0);
  const [autoStarted, setAutoStarted] = useState(false);
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 1024 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 1024);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || isMobile) {
      setProgress(1);
      setAutoPull(1);
      setAutoStarted(true);
      return;
    }

    let rafId = null;

    const updateProgress = () => {
      rafId = null;
      const el = wrapperRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(el.offsetHeight - window.innerHeight, 1);
      const nextP = clamp(-rect.top / scrollable, 0, 1);
      setProgress(nextP);

      // Scroll 1 shows heading; once scrolled slightly past, auto-walk triggers!
      if (nextP >= 0.16) {
        setAutoStarted(true);
      } else if (nextP <= 0.03) {
        setAutoStarted(false);
        setAutoPull(0);
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isMobile]);

  // Smooth automatic robot walk-in playback once triggered by the first scroll!
  useEffect(() => {
    if (!autoStarted || isMobile) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setAutoPull(1);
      return;
    }

    let rafId = null;
    const durationMs = 3400; // smooth, natural 3.4s walk across the stage
    const startTs = performance.now();

    const tick = (now) => {
      const elapsed = now - startTs;
      const t = clamp(elapsed / durationMs, 0, 1);
      setAutoPull(t);
      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [autoStarted, isMobile]);

  // First scroll (0..0.16): Centered heading on dark cosmic stage
  // After trigger: Heading glides smoothly to top & robot AUTOMATICALLY walks in pulling all 4 cards!
  const headerPhase = autoStarted
    ? 1
    : easeOutCubic(clamp(progress / 0.22, 0, 1));
  const headerShiftY = (1 - headerPhase) * 28;
  const headerScale = 1.24 - headerPhase * 0.24;

  const sceneFade = autoStarted ? 1 : easeOutCubic(clamp((progress - 0.1) / 0.08, 0, 1));
  const trainPull = easeOutCubic(autoPull);

  const vw = typeof window !== "undefined" ? window.innerWidth : 1366;
  // Total train width: Robot+Tether (242) + 4×232 cards (928) + 3×20 gaps (60) = 1230px
  // Fits 100% of the robot AND all 4 cards simultaneously on 1280px, 1366px, and wider monitors!
  const startX = Math.min(Math.max(vw * 0.85, 760), 1160);
  const endX = 0;
  const trainTranslateX = startX + (endX - startX) * trainPull;

  // Smooth real-time alternating walking stride synced to the auto-walk progress
  const strideAngle = autoPull * Math.PI * 10;
  const walkFade =
    autoPull > 0 && autoPull < 1
      ? Math.min(clamp(autoPull * 8, 0, 1), clamp((1 - autoPull) * 6, 0, 1))
      : 0;

  // Front leg (bright foreground leg) — swings forward (+deg left) & back (-deg right), knee bends backward (-deg)
  const frontHipDeg = walkFade * (-2 + Math.sin(strideAngle) * 18);
  const frontKneeDeg = walkFade * (-Math.max(0, Math.sin(strideAngle - 0.85)) * 22);

  // Back leg (rear leg) — opposite phase, clearly steps ahead & pushes off behind
  const backHipDeg = walkFade * (6 + Math.sin(strideAngle + Math.PI) * 19);
  const backKneeDeg = walkFade * (10 - Math.max(0, Math.sin(strideAngle + Math.PI - 0.85)) * 22);

  // Front arm swings boldly opposite the front leg
  const frontArmDeg = walkFade * (-Math.sin(strideAngle) * 20);

  // Crisp double-bounce hip lift & pulling forward lean
  const stepBounce = walkFade * (-Math.abs(Math.sin(strideAngle)) * 7);
  const stepLean = -1.2 + walkFade * (-1.4 + Math.cos(strideAngle) * 1.1);
  const shadowScale = 1 - walkFade * 0.08 + walkFade * Math.abs(Math.cos(strideAngle)) * 0.2;

  // Exact orb anchor coordinates inside 242×312 robot+tether box (robot is 204×272 bottom-left)
  const orbX = 139;
  const orbY = 40 + 139 + stepBounce;
  const pulseT = (((autoPull * 6) % 1) + 1) % 1;

  return (
    <section
      ref={wrapperRef}
      id="how-we-work"
      aria-label="How We Work"
      className={`relative w-full overflow-x-clip bg-[#04061b] ${
        isMobile ? "h-auto py-16" : "h-[185vh]"
      }`}
    >
      <div
        className={`flex w-full flex-col items-center overflow-hidden bg-[radial-gradient(58%_50%_at_50%_46%,rgba(55,48,140,0.34)_0%,rgba(14,16,52,0.52)_52%,rgba(4,6,27,1)_100%),linear-gradient(180deg,#04061b_0%,#090c2b_50%,#04061a_100%)] text-white ${
          isMobile
            ? "relative gap-10 px-5"
            : "sticky top-0 h-screen min-h-[620px] justify-between px-4 pb-5 pt-[92px] sm:px-6 sm:pt-[98px]"
        }`}
      >
        {/* Subtle cosmic dust / star specks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {STARS.map((st, idx) => (
            <span
              key={idx}
              className="absolute rounded-full bg-indigo-200/55"
              style={{
                left: `${st.x}%`,
                top: `${st.y}%`,
                width: `${st.s}px`,
                height: `${st.s}px`,
              }}
            />
          ))}
        </div>

        {/* Faint perspective floor grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[25%] -right-[25%] bottom-0 h-[40%] bg-[linear-gradient(rgba(125,155,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(125,155,255,0.08)_1px,transparent_1px)] bg-[length:58px_58px] [mask-image:linear-gradient(180deg,transparent_0%,rgba(0,0,0,0.7)_55%,rgba(0,0,0,0.2)_100%)] [-webkit-mask-image:linear-gradient(180deg,transparent_0%,rgba(0,0,0,0.7)_55%,rgba(0,0,0,0.2)_100%)] [transform:perspective(500px)_rotateX(66deg)]"
        />

        {/* STAGE 1 -> STAGE 2 HEADER */}
        <div
          className="relative z-20 mx-auto max-w-3xl shrink-0 text-center transition-transform duration-700 ease-out will-change-transform"
          style={
            isMobile
              ? undefined
              : {
                  transform: `translate3d(0, ${headerShiftY}vh, 0) scale(${headerScale})`,
                }
          }
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-indigo-100/80 sm:text-xs">
            How We Work
          </p>
          <h2 className="mt-2 text-[clamp(1.6rem,3vw,2.6rem)] font-bold leading-[1.12] tracking-[-0.03em] text-white">
            Built for calm,{" "}
            <span className="bg-gradient-to-r from-[#38bdf8] via-[#a78bfa] to-[#f472b6] bg-clip-text pr-1 font-serif font-semibold italic text-transparent">
              predictable
            </span>{" "}
            delivery
          </h2>
          {isMobile && (
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-indigo-100/75">
              Clear milestones, direct engineer communication, and measurable
              progress at every stage from kickoff to launch.
            </p>
          )}
        </div>

        {/* STAGE 2: UNIFIED 3D TRANSPARENT ROBOT + ENERGY TETHER + 4 LINKED CARDS */}
        {!isMobile ? (
          <div
            className="relative z-10 flex w-full flex-1 items-center justify-center overflow-hidden px-3 will-change-transform sm:px-6"
            style={{ opacity: sceneFade }}
          >
            {/* Full-width glowing neon floor rail stretching edge-to-edge under robot feet & cards */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-[26px] z-0 h-[2px] bg-gradient-to-r from-[#38bdf8]/20 via-[#38bdf8]/85 to-[#8b5cf6]/30 shadow-[0_0_16px_rgba(56,189,248,0.65)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-[22px] z-0 h-3 bg-gradient-to-r from-transparent via-[#38bdf8]/20 to-transparent blur-md"
            />

            {/* Unified Centered Moving Assembly (1230px total width — full robot + all 4 cards always fit!) */}
            <div
              className="relative z-10 flex items-end py-4 will-change-transform"
              style={{
                transform: `translate3d(${trainTranslateX}px, 0, 0)`,
              }}
            >
              {/* 3D Robot + Locked Tether Unit (242px wide × 312px tall; robot occupies bottom-left 204×272) */}
              <div className="relative flex h-[312px] w-[242px] shrink-0 items-end">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-12 h-[190px] w-[160px] rounded-full bg-indigo-400/20 blur-3xl"
                />
                {/* Pulsing ground shadow under robot feet */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-1 left-7 h-4 w-[142px] origin-center rounded-full bg-cyan-300/40 blur-xl will-change-transform"
                  style={{ transform: `scaleX(${shadowScale})` }}
                />

                {/* ARTICULATED 3D PHOTOREALISTIC ROBOT RIG (Real Moving Hips, Bending Knees & Swinging Arm!) */}
                <div
                  className="relative z-10 h-[272px] w-[204px] origin-bottom will-change-transform"
                  style={{
                    transform: `translate3d(0, ${stepBounce}px, 0) rotate(${stepLean}deg)`,
                  }}
                >
                  {/* Back Leg (Hip -> nested Knee/Shin/Boot, slightly brightened so both legs read clearly!) */}
                  <div
                    className="pointer-events-none absolute inset-0 brightness-[1.12] contrast-[1.06] will-change-transform"
                    style={{
                      transformOrigin: "44.7% 50.3%",
                      transform: `rotate(${backHipDeg}deg)`,
                    }}
                  >
                    <img
                      src={rigBackThigh}
                      alt=""
                      className="absolute inset-0 h-full w-full select-none object-contain"
                    />
                    <img
                      src={rigBackShin}
                      alt=""
                      className="absolute inset-0 h-full w-full select-none object-contain will-change-transform"
                      style={{
                        transformOrigin: "56.7% 65.6%",
                        transform: `rotate(${backKneeDeg}deg)`,
                      }}
                    />
                  </div>

                  {/* Upper Torso + Head + Trailing Pulling Arm & Glowing Orb */}
                  <img
                    src={rigBody}
                    alt="Futuristic 3D robot walking and pulling delivery process cards"
                    className="pointer-events-none absolute inset-0 h-full w-full select-none object-contain drop-shadow-[0_12px_28px_rgba(99,102,241,0.3)]"
                  />

                  {/* Front Leg (Hip -> nested Knee/Shin/Boot) */}
                  <div
                    className="pointer-events-none absolute inset-0 will-change-transform"
                    style={{
                      transformOrigin: "57.3% 49.0%",
                      transform: `rotate(${frontHipDeg}deg)`,
                    }}
                  >
                    <img
                      src={rigFrontThigh}
                      alt=""
                      className="absolute inset-0 h-full w-full select-none object-contain"
                    />
                    <img
                      src={rigFrontShin}
                      alt=""
                      className="absolute inset-0 h-full w-full select-none object-contain will-change-transform"
                      style={{
                        transformOrigin: "45.4% 66.1%",
                        transform: `rotate(${frontKneeDeg}deg)`,
                      }}
                    />
                  </div>

                  {/* Front Swinging Arm */}
                  <img
                    src={rigFrontArm}
                    alt=""
                    className="pointer-events-none absolute inset-0 h-full w-full select-none object-contain will-change-transform"
                    style={{
                      transformOrigin: "41.2% 28.0%",
                      transform: `rotate(${frontArmDeg}deg)`,
                    }}
                  />
                </div>

                {/* Locked SVG Energy Tether from palm orb (orbX, orbY) straight to Card 01 dot (242, 186) */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 242 312"
                  className="pointer-events-none absolute inset-0 z-30 h-[312px] w-[242px] overflow-visible"
                >
                  <defs>
                    <linearGradient id="pcsTetherGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#f0abfc" />
                      <stop offset="48%" stopColor="#a78bfa" />
                      <stop offset="100%" stopColor="#38bdf8" />
                    </linearGradient>
                  </defs>
                  <line
                    x1={orbX}
                    y1={orbY}
                    x2="242"
                    y2="186"
                    stroke="url(#pcsTetherGrad)"
                    strokeWidth="8"
                    strokeLinecap="round"
                    opacity="0.34"
                  />
                  <line
                    x1={orbX}
                    y1={orbY}
                    x2="242"
                    y2="186"
                    stroke="url(#pcsTetherGrad)"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                  <circle
                    cx={orbX + (242 - orbX) * pulseT}
                    cy={orbY + (186 - orbY) * pulseT}
                    r="3"
                    fill="#e0f2fe"
                  />
                  <circle cx={orbX} cy={orbY} r="5" fill="#fdf4ff" />
                  <circle cx={orbX} cy={orbY} r="11" fill="#c084fc" opacity="0.38" />
                </svg>
              </div>

              {/* Linked 4-Card Process Train */}
              <div className="relative flex flex-col">
                <div className="relative flex items-stretch gap-5">
                  {STEPS.map((step, idx) => {
                    const Icon = step.Icon;
                    return (
                      <div
                        key={step.num}
                        className="relative flex shrink-0 items-center"
                      >
                        {idx === 0 && (
                          <span
                            aria-hidden="true"
                            className="absolute -left-[6px] top-[186px] z-30 h-3 w-3 -translate-y-1/2 rounded-full border-2 border-white bg-[#38bdf8] shadow-[0_0_16px_#38bdf8,0_0_26px_#a78bfa]"
                          />
                        )}

                        <article
                          className={`group relative flex h-[312px] w-[232px] shrink-0 flex-col overflow-hidden rounded-[20px] border border-indigo-200/20 bg-[#0a0f2c]/95 shadow-[0_24px_60px_-24px_rgba(2,6,28,0.85)] backdrop-blur-xl transition-all duration-300 ${step.cardGlow}`}
                        >
                          <span
                            aria-hidden="true"
                            className={`pointer-events-none absolute inset-x-0 top-0 z-20 h-[2.5px] bg-gradient-to-r ${step.topGlow}`}
                          />

                          <div
                            className={`relative flex h-[112px] items-center justify-center overflow-hidden bg-gradient-to-br ${step.previewBg} p-4`}
                          >
                            <span className="absolute left-3 top-3 z-10 inline-flex items-center rounded-full border border-white/20 bg-[#04091f]/70 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-white/95 backdrop-blur-md">
                              {step.label}
                            </span>

                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute h-28 w-28 rounded-full border border-white/[0.06]"
                            />
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute h-18 w-18 rounded-full border border-white/[0.08]"
                            />

                            <div
                              className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl border bg-gradient-to-br shadow-xl backdrop-blur-md transition-transform duration-300 group-hover:scale-110 ${step.iconBox}`}
                            >
                              <Icon size={23} />
                            </div>
                          </div>

                          <div className="flex flex-1 flex-col p-4 pt-3">
                            <span
                              className={`text-[9.5px] font-bold uppercase tracking-[0.08em] ${step.eyebrowColor}`}
                            >
                              {step.deliverable}
                            </span>
                            <h3 className="mt-1 text-[17.5px] font-bold leading-tight tracking-[-0.02em] text-white">
                              {step.title}
                            </h3>
                            <p className="mt-1.5 line-clamp-3 text-[11.5px] leading-relaxed text-indigo-100/75">
                              {step.desc}
                            </p>

                            <div className="mt-auto pt-3">
                              <button
                                type="button"
                                onClick={() => navigate("/contact")}
                                className="group/btn inline-flex items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-3.5 text-[11px] font-bold text-[#070b2b] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-cyan-50"
                              >
                                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#090f47] text-white transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:bg-[#1d5eff]">
                                  <ArrowRight size={11} />
                                </span>
                                {step.cta}
                              </button>
                            </div>
                          </div>
                        </article>

                        {idx < STEPS.length - 1 && (
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -right-5 top-[186px] z-30 flex w-5 -translate-y-1/2 items-center justify-between"
                          >
                            <span className="h-2 w-2 rounded-full border-2 border-white bg-[#38bdf8] shadow-[0_0_12px_#38bdf8]" />
                            <span className="h-[2px] flex-1 bg-gradient-to-r from-[#38bdf8] via-[#a78bfa] to-[#38bdf8] shadow-[0_0_8px_#38bdf8]" />
                            <span className="h-2 w-2 rounded-full border-2 border-white bg-[#38bdf8] shadow-[0_0_12px_#38bdf8]" />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Glowing Bottom Rail Track aligned straight under all 4 cards */}
                <div
                  aria-hidden="true"
                  className="relative -mb-1 mt-4 h-[2px] w-full bg-gradient-to-r from-[#38bdf8]/65 via-[#a78bfa]/75 to-[#ec4899]/55"
                >
                  {STEPS.map((s, idx) => (
                    <span
                      key={s.num}
                      className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_12px_#38bdf8,0_0_22px_#8b5cf6]"
                      style={{ left: `${116 + idx * 252}px` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Mobile / Tablet clean vertical layout with transparent 3D robot */
          <div className="relative z-10 w-full max-w-2xl space-y-4">
            <div className="mx-auto flex w-40 items-center justify-center">
              <img
                src={robotImg}
                alt="PCS futuristic 3D delivery robot"
                className="w-full select-none object-contain drop-shadow-[0_12px_28px_rgba(99,102,241,0.3)]"
              />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {STEPS.map((step) => {
                const Icon = step.Icon;
                return (
                  <article
                    key={step.num}
                    className="relative flex flex-col overflow-hidden rounded-[22px] border border-indigo-200/20 bg-[#0a0f2c]/95 p-5 shadow-xl"
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r ${step.topGlow}`}
                    />
                    <div className="flex items-center justify-between">
                      <span className="inline-flex rounded-full border border-white/20 bg-white/[0.08] px-2.5 py-0.5 text-[10.5px] font-bold tracking-wider text-white">
                        {step.label}
                      </span>
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-xl border bg-gradient-to-br ${step.iconBox}`}
                      >
                        <Icon size={17} />
                      </span>
                    </div>
                    <span
                      className={`mt-4 text-[10px] font-bold uppercase tracking-[0.09em] ${step.eyebrowColor}`}
                    >
                      Deliverable · {step.deliverable}
                    </span>
                    <h3 className="mt-1 text-lg font-bold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-indigo-100/80">
                      {step.desc}
                    </p>
                    <button
                      type="button"
                      onClick={() => navigate("/contact")}
                      className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-4 text-xs font-bold text-[#070b2b]"
                    >
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#090f47] text-white">
                        <ArrowRight size={12} />
                      </span>
                      {step.cta}
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        </div>
      </section>
  );
}
