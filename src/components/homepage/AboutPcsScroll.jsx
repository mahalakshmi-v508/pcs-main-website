import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const clamp = (val, min = 0, max = 1) => Math.min(max, Math.max(min, val));
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

// Deterministic pseudo-random helper so every letter flies in from a unique 360° direction
const pseudo = (seed) => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const COPY_WORDS = [
  { text: "We’re", accent: false },
  { text: "a", accent: false },
  { text: "passionate", accent: true },
  { text: "creatives", accent: true },
  { text: "and", accent: false },
  { text: "experts", accent: false },
  { text: "who", accent: false },
  { text: "believe", accent: false },
  { text: "in", accent: false },
  { text: "delivering", accent: false },
  { text: "results.", accent: false },
  { text: "With", accent: false },
  { text: "experience", accent: false },
  { text: "in", accent: false },
  { text: "Web", accent: false },
  { text: "Development,", accent: false },
  { text: "Digital", accent: false },
  { text: "Marketing,", accent: false },
  { text: "and", accent: false },
  { text: "UI/UX", accent: false },
  { text: "Design,", accent: false },
  { text: "we", accent: false },
  { text: "help", accent: false },
  { text: "brands", accent: false },
  { text: "stand", accent: false },
  { text: "out", accent: false },
  { text: "in", accent: false },
  { text: "the", accent: false },
  { text: "crowded", accent: false },
  { text: "digital", accent: false },
  { text: "space.", accent: false },
];

const FULL_COPY = COPY_WORDS.map((w) => w.text).join(" ");

export default function AboutPcsScroll() {
  const navigate = useNavigate();
  const wrapperRef = useRef(null);
  const [progress, setProgress] = useState(0);

  // Precompute unique 360-degree fly-in vector for every single letter
  const { letterWords, totalLetters } = useMemo(() => {
    let cursor = 0;
    const words = COPY_WORDS.map((word) => {
      const chars = Array.from(word.text).map((ch) => {
        const idx = cursor++;
        const angle = pseudo(idx + 1) * Math.PI * 2; // full 360° scatter
        const dist = 110 + pseudo(idx + 41) * 180; // 110px–290px from all sides
        const rot = (pseudo(idx + 97) - 0.5) * 110; // -55deg to +55deg tumble
        const order = pseudo(idx + 193); // stagger organically across letters
        return {
          ch,
          idx,
          dx: Math.cos(angle) * dist,
          dy: Math.sin(angle) * dist,
          rot,
          start: 0.14 + order * 0.42, // lands between 0.36 and 0.78
        };
      });
      return { ...word, chars };
    });
    return { letterWords: words, totalLetters: cursor };
  }, []);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setProgress(1);
      return;
    }

    let rafId = null;

    const updateProgress = () => {
      rafId = null;
      const el = wrapperRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(el.offsetHeight - window.innerHeight, 1);
      const raw = clamp(-rect.top / scrollable, 0, 1);
      setProgress(raw);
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
  }, []);

  // Phase 1 -> 2 choreography: ABOUT PCS glides cleanly from center to top
  const titlePhase = easeOutCubic(clamp(progress / 0.5, 0, 1));
  const titleTranslateY = (1 - titlePhase) * 23;
  const titleScale = 1.8 - titlePhase * 0.8;

  // Staggered reveal for cards and CTAs (buttons appear clearly well before scroll ends)
  const card1Phase = easeOutCubic(clamp((progress - 0.5) / 0.22, 0, 1));
  const card2Phase = easeOutCubic(clamp((progress - 0.54) / 0.22, 0, 1));
  const ctaPhase = easeOutCubic(clamp((progress - 0.58) / 0.22, 0, 1));

  // Keeps letters hidden cleanly on Stage 1 before scroll begins
  const copyWrapOpacity = clamp((progress - 0.12) / 0.1, 0, 1);

  return (
    <section
      ref={wrapperRef}
      aria-label="About PCS Software Solutions"
      className="relative h-[240vh] w-full"
      data-letter-count={totalLetters}
    >
      {/* Clean, line-free sticky full-screen lavender-white stage sized to fit 720p+ laptops with zero clipping */}
      <div className="sticky top-0 flex h-screen min-h-[600px] w-full flex-col items-center justify-between overflow-hidden bg-[radial-gradient(65%_55%_at_12%_18%,#ffffff_0%,#eef0ff_45%,transparent_80%),radial-gradient(60%_55%_at_88%_82%,#ffffff_0%,#ebe9ff_45%,transparent_80%),linear-gradient(135deg,#f8f9ff_0%,#e7eaff_48%,#efedff_100%)] px-5 pb-4 pt-[86px] sm:px-8 sm:pb-5 sm:pt-[94px]">
        {/* Centered content column */}
        <div className="relative z-10 flex w-full max-w-5xl flex-1 flex-col items-center justify-center text-center">
          {/* STAGE 1 -> STAGE 2: ABOUT PCS Wordmark */}
          <h2
            className="origin-center font-sans text-[clamp(1.85rem,3.6vw,2.85rem)] font-extrabold uppercase leading-none tracking-[0.04em] will-change-transform"
            style={{
              transform: `translate3d(0, ${titleTranslateY}vh, 0) scale(${titleScale})`,
            }}
          >
            <span className="text-[#060830]">ABOUT </span>
            <span className="bg-gradient-to-r from-[#19159c] via-[#4a28cf] to-[#7c3aed] bg-clip-text text-transparent">
              PCS
            </span>
          </h2>

          {/* Per-Letter 360° Magnetic Assembly Copy */}
          <p
            aria-label={FULL_COPY}
            style={{ opacity: copyWrapOpacity }}
            className="mt-8 max-w-[860px] text-[clamp(1.06rem,2.05vw,1.68rem)] font-semibold leading-[1.52] tracking-[0.005em] text-[#080c2e] sm:mt-9"
          >
            {letterWords.map((word, wIdx) => (
              <React.Fragment key={`${word.text}-${wIdx}`}>
                <span
                  aria-hidden="true"
                  className="mr-[0.26em] inline-block whitespace-nowrap last:mr-0"
                >
                  {word.chars.map((letter) => {
                    const p = easeOutCubic(
                      clamp((progress - letter.start) / 0.24, 0, 1)
                    );
                    const tx = (1 - p) * letter.dx;
                    const ty = (1 - p) * letter.dy;
                    const rot = (1 - p) * letter.rot;
                    const sc = 0.55 + p * 0.45;

                    return (
                      <span
                        key={letter.idx}
                        className={`inline-block will-change-transform ${
                          word.accent
                            ? "bg-gradient-to-r from-[#4b1ea8] via-[#9c1fa0] to-[#e11d74] bg-clip-text pr-[1.5px] font-serif font-semibold italic text-transparent"
                            : "pr-[0.5px]"
                        }`}
                        style={{
                          opacity: p,
                          transform: `translate3d(${tx}px, ${ty}px, 0) rotate(${rot}deg) scale(${sc})`,
                        }}
                      >
                        {letter.ch}
                      </span>
                    );
                  })}
                </span>
              </React.Fragment>
            ))}
          </p>

          {/* Two Floating White Stat Cards gliding together from left & right */}
          <div className="mt-7 grid w-full max-w-[660px] grid-cols-1 gap-3.5 sm:mt-8 sm:grid-cols-2 sm:gap-5">
            <div
              className="flex flex-col items-center justify-center rounded-[22px] border border-white/90 bg-white/92 px-8 py-4 shadow-[0_20px_48px_-24px_rgba(24,18,102,0.22)] backdrop-blur-sm will-change-transform sm:py-5"
              style={{
                opacity: card1Phase,
                transform: `translate3d(${(1 - card1Phase) * -52}px, ${(1 - card1Phase) * 20}px, 0)`,
              }}
            >
              <span className="bg-gradient-to-br from-[#1d1c98] via-[#4a2ed4] to-[#7c3aed] bg-clip-text text-[2.3rem] font-extrabold leading-none tracking-[-0.03em] text-transparent sm:text-[2.95rem]">
                6+
              </span>
              <span className="mt-1.5 text-[13px] font-medium text-[#2c3154] sm:text-[14px]">
                Years of Experience
              </span>
            </div>

            <div
              className="flex flex-col items-center justify-center rounded-[22px] border border-white/90 bg-white/92 px-8 py-4 shadow-[0_20px_48px_-24px_rgba(24,18,102,0.22)] backdrop-blur-sm will-change-transform sm:py-5"
              style={{
                opacity: card2Phase,
                transform: `translate3d(${(1 - card2Phase) * 52}px, ${(1 - card2Phase) * 20}px, 0)`,
              }}
            >
              <span className="bg-gradient-to-br from-[#1d1c98] via-[#4a2ed4] to-[#7c3aed] bg-clip-text text-[2.3rem] font-extrabold leading-none tracking-[-0.03em] text-transparent sm:text-[2.95rem]">
                20+
              </span>
              <span className="mt-1.5 text-[13px] font-medium text-[#2c3154] sm:text-[14px]">
                Successful Projects
              </span>
            </div>
          </div>

          {/* Bottom CTA Row matching reference screenshot */}
          <div
            className="mt-5 flex flex-wrap items-center justify-center gap-6 will-change-transform sm:mt-6 sm:gap-9"
            style={{
              opacity: ctaPhase,
              transform: `translate3d(0, ${(1 - ctaPhase) * 18}px, 0)`,
            }}
          >
            <button
              type="button"
              onClick={() => navigate("/aboutbanner")}
              className="border-b-[1.5px] border-[#0a0f5c] pb-[2px] text-[14.5px] font-semibold text-[#0a0f5c] transition-colors duration-200 hover:border-[#7c3aed] hover:text-[#4a28cf] sm:text-[15.5px]"
            >
              Know More About Us
            </button>

            <button
              type="button"
              onClick={() => navigate("/contact")}
              className="group inline-flex items-center gap-3.5 rounded-full bg-[#dcdcd9]/95 py-1.5 pl-1.5 pr-6 text-[14px] font-semibold text-[#0b0e1e] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-md sm:text-[14.5px]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#070a4a] text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:bg-[#4a28cf]">
                <ArrowRight size={16} />
              </span>
              Let’s Discuss
            </button>
          </div>
        </div>

        {/* Bottom thin gradient scroll progress bar */}
        <div
          aria-hidden="true"
          className="relative z-10 h-[3px] w-44 overflow-hidden rounded-full bg-[#d3d7ec] sm:w-56"
        >
          <div
            className="h-full origin-left rounded-full bg-gradient-to-r from-[#090d4c] via-[#4a28cf] to-[#e11d74] will-change-transform"
            style={{ transform: `scaleX(${Math.max(0.08, progress)})` }}
          />
        </div>
      </div>
    </section>
  );
}
