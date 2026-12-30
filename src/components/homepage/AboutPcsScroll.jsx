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

// Geometric shard slices that fly in separately and assemble seamlessly into solid "6+" / "20+"
const NUMERAL_SHARDS = [
  { clip: "polygon(0% 0%, 44% 0%, 36% 52%, 0% 48%)", dx: -135, dy: -110, rot: -42, start: 0.48 },
  { clip: "polygon(43% 0%, 76% 0%, 68% 50%, 35% 52%)", dx: 24, dy: -130, rot: 26, start: 0.51 },
  { clip: "polygon(75% 0%, 100% 0%, 100% 54%, 67% 50%)", dx: 138, dy: -90, rot: 38, start: 0.54 },
  { clip: "polygon(0% 47%, 36% 51%, 40% 100%, 0% 100%)", dx: -132, dy: 96, rot: -34, start: 0.52 },
  { clip: "polygon(35% 51%, 68% 49%, 64% 100%, 39% 100%)", dx: -16, dy: 120, rot: 22, start: 0.55 },
  { clip: "polygon(67% 49%, 100% 53%, 100% 100%, 63% 100%)", dx: 140, dy: 102, rot: 35, start: 0.58 },
];

const NUMERAL_TEXT_CLASS =
  "inline-block bg-gradient-to-br from-[#1d1c98] via-[#4a2ed4] to-[#7c3aed] bg-clip-text text-[3.1rem] font-extrabold leading-none tracking-[-0.03em] text-transparent sm:text-[3.9rem] lg:text-[4.35rem]";

function ShatteredNumeral({ text, progress, offset = 0 }) {
  // Check if all shards finished locking together so we cross-fade to single crisp glyph (zero hairline seam)
  const finalSolid = clamp((progress - (0.76 + offset)) / 0.08, 0, 1);

  return (
    <span className="relative inline-block select-none">
      {/* Final razor-sharp solid numeral once shards lock */}
      <span className={NUMERAL_TEXT_CLASS} style={{ opacity: finalSolid }}>
        {text}
      </span>

      {/* 6 individual flying shard pieces snapping together from all directions */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ opacity: 1 - finalSolid * 0.999 }}
      >
        {NUMERAL_SHARDS.map((shard, idx) => {
          const p = easeOutCubic(
            clamp((progress - (shard.start + offset)) / 0.24, 0, 1)
          );
          const dirFlip = offset > 0 && idx % 2 === 0 ? -1 : 1;
          const tx = (1 - p) * shard.dx * dirFlip;
          const ty = (1 - p) * shard.dy;
          const rot = (1 - p) * shard.rot * dirFlip;
          const sc = 0.5 + p * 0.5;

          return (
            <span
              key={idx}
              className={`absolute inset-0 will-change-transform ${NUMERAL_TEXT_CLASS}`}
              style={{
                clipPath: shard.clip,
                WebkitClipPath: shard.clip,
                opacity: p,
                transform: `translate3d(${tx}px, ${ty}px, 0) rotate(${rot}deg) scale(${sc})`,
              }}
            >
              {text}
            </span>
          );
        })}
      </span>
    </span>
  );
}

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

  // Separate 360° magnetic assembly phases for every part below the paragraph
  const partP = (start, dur = 0.24) => easeOutCubic(clamp((progress - start) / dur, 0, 1));
  const card1BoxP = partP(0.46, 0.24);
  const card1LblP = partP(0.58, 0.22);

  const card2BoxP = partP(0.50, 0.24);
  const card2LblP = partP(0.62, 0.22);

  const knowBtnP = partP(0.60, 0.22);
  const discussBtnP = partP(0.64, 0.22);
  const discussIconP = partP(0.68, 0.2);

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

          {/* Two Floating White Stat Cards — every card, numeral & label flies in separately and snaps together! */}
          <div className="mt-6 grid w-full max-w-[700px] grid-cols-1 gap-3.5 sm:mt-7 sm:grid-cols-2 sm:gap-5">
            <div
              className="flex flex-col items-center justify-center rounded-[22px] border border-white/90 bg-white/92 px-8 py-4 shadow-[0_20px_48px_-24px_rgba(24,18,102,0.22)] backdrop-blur-sm will-change-transform sm:py-5"
              style={{
                opacity: card1BoxP,
                transform: `translate3d(${(1 - card1BoxP) * -170}px, ${(1 - card1BoxP) * 110}px, 0) rotate(${(1 - card1BoxP) * -14}deg) scale(${0.65 + card1BoxP * 0.35})`,
              }}
            >
              <ShatteredNumeral text="6+" progress={progress} offset={0} />
              <span
                className="mt-1.5 inline-block text-[13px] font-medium text-[#2c3154] will-change-transform sm:text-[14.5px]"
                style={{
                  opacity: card1LblP,
                  transform: `translate3d(${(1 - card1LblP) * 70}px, ${(1 - card1LblP) * 65}px, 0) rotate(${(1 - card1LblP) * 8}deg)`,
                }}
              >
                Years of Experience
              </span>
            </div>

            <div
              className="flex flex-col items-center justify-center rounded-[22px] border border-white/90 bg-white/92 px-8 py-4 shadow-[0_20px_48px_-24px_rgba(24,18,102,0.22)] backdrop-blur-sm will-change-transform sm:py-5"
              style={{
                opacity: card2BoxP,
                transform: `translate3d(${(1 - card2BoxP) * 170}px, ${(1 - card2BoxP) * 115}px, 0) rotate(${(1 - card2BoxP) * 14}deg) scale(${0.65 + card2BoxP * 0.35})`,
              }}
            >
              <ShatteredNumeral text="20+" progress={progress} offset={0.04} />
              <span
                className="mt-1.5 inline-block text-[13px] font-medium text-[#2c3154] will-change-transform sm:text-[14.5px]"
                style={{
                  opacity: card2LblP,
                  transform: `translate3d(${(1 - card2LblP) * -75}px, ${(1 - card2LblP) * 65}px, 0) rotate(${(1 - card2LblP) * -8}deg)`,
                }}
              >
                Successful Projects
              </span>
            </div>
          </div>

          {/* Bottom CTA Row — each button & arrow badge flies in separately and locks into place! */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-6 sm:mt-6 sm:gap-9">
            <button
              type="button"
              onClick={() => navigate("/aboutbanner")}
              style={{
                opacity: knowBtnP,
                transform: `translate3d(${(1 - knowBtnP) * -150}px, ${(1 - knowBtnP) * 70}px, 0) rotate(${(1 - knowBtnP) * -10}deg) scale(${0.7 + knowBtnP * 0.3})`,
              }}
              className="border-b-[1.5px] border-[#0a0f5c] pb-[2px] text-[14.5px] font-semibold text-[#0a0f5c] transition-colors duration-200 will-change-transform hover:border-[#7c3aed] hover:text-[#4a28cf] sm:text-[15.5px]"
            >
              Know More About Us
            </button>

            <button
              type="button"
              onClick={() => navigate("/contact")}
              style={{
                opacity: discussBtnP,
                transform: `translate3d(${(1 - discussBtnP) * 150}px, ${(1 - discussBtnP) * 75}px, 0) rotate(${(1 - discussBtnP) * 10}deg) scale(${0.7 + discussBtnP * 0.3})`,
              }}
              className="group inline-flex items-center gap-3.5 rounded-full bg-[#dcdcd9]/95 py-1.5 pl-1.5 pr-6 text-[14px] font-semibold text-[#0b0e1e] shadow-sm transition-colors duration-200 will-change-transform hover:bg-white hover:shadow-md sm:text-[14.5px]"
            >
              <span
                style={{
                  opacity: discussIconP,
                  transform: `translate3d(${(1 - discussIconP) * -45}px, ${(1 - discussIconP) * -30}px, 0) rotate(${(1 - discussIconP) * -90}deg) scale(${0.4 + discussIconP * 0.6})`,
                }}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#070a4a] text-white transition-colors duration-200 will-change-transform group-hover:bg-[#4a28cf]"
              >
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
