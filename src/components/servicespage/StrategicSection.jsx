import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import first from "../assets/services/1.webp";
import Second from "../assets/services/2.webp";
import Third from "../assets/services/3.webp";
import Four from "../assets/services/4.webp";

gsap.registerPlugin(ScrollTrigger);

const DEFAULT_SERVICES = [
  {
    title: "Web Design",
    subtitle: "& Development",
    route: "/webdesign",
    description:
      "We build high-performance, scalable and visually stunning websites tailored to your business goals. From corporate websites to advanced web applications, our development approach ensures speed, security, clean UI and a seamless user experience across all devices.",
    image: first,
  },
  {
    title: "App Design",
    subtitle: "& Development",
    route: "/appdesign",
    description:
      "We create intuitive, fast and robust mobile applications for Android, iOS and cross-platform environments. Our team handles everything—from UX planning and interface design to backend development and cloud deployment—ensuring your app performs flawlessly from day one.",
    image: Second,
  },
  {
    title: "Branding &",
    subtitle: "Creative Services",
    route: "/branding",
    description:
      "We craft strong brand identities that communicate who you are and what you stand for. Our creative services include brand strategy, logo design, UI/UX guidelines, visual systems and complete digital branding solutions that help your business look polished and professional.",
    image: Third,
  },
  {
    title: "Digital",
    subtitle: "Marketing",
    route: "/digitalmarketing",
    description:
      "We help your business grow online through data-driven digital marketing strategies. From SEO and social media management to paid campaigns and content marketing, we ensure your brand reaches the right audience and converts effectively.",
    image: Four,
  },
];

// Clean concise uppercase display word for the centered vertical stack
function getStackWord(service) {
  if (service.stackTitle) return service.stackTitle.toUpperCase();
  const full = `${service.title || ""} ${service.subtitle || ""}`.toLowerCase();
  if (full.includes("web")) return "WEB DESIGN";
  if (full.includes("app")) return "APP DESIGN";
  if (full.includes("brand")) return "BRANDING";
  if (full.includes("digital") || full.includes("market")) return "MARKETING";
  return (service.title || "").replace(/[&]/g, "").trim().toUpperCase();
}

const WORD_TEXT_CLASS =
  "relative z-[1] m-0 inline-block origin-center scale-y-[1.12] whitespace-nowrap font-['Anton','Impact','Bebas_Neue','Arial_Narrow',sans-serif] text-[clamp(2.2rem,11vw,3.8rem)] font-normal uppercase leading-[1.2] tracking-[-0.015em] text-white min-[901px]:max-[1200px]:text-[clamp(2.15rem,4.8vw,3.8rem)] min-[1201px]:text-[clamp(2.35rem,min(7.4vw,14vh),5.1rem)]";

const CARD_MEDIA_CLASS =
  "relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[#111111] shadow-[0_24px_64px_rgba(0,0,0,0.65)]";

const CARD_IMG_CLASS =
  "block h-full w-full object-cover transition-transform duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]";

const CARD_HEADING_CLASS =
  "m-0 mb-[10px] font-['WF_Visual_Sans',-apple-system,BlinkMacSystemFont,'Segoe_UI',sans-serif] text-[clamp(1.15rem,1.7vw,1.6rem)] font-semibold leading-[1.18] tracking-[-0.025em] text-white";

const CARD_DESC_CLASS =
  "m-0 font-['WF_Visual_Sans',-apple-system,BlinkMacSystemFont,'Segoe_UI',sans-serif] text-[clamp(0.84rem,0.94vw,0.94rem)] font-normal leading-[1.5] text-white/[0.68]";

export default function StrategicSection({ services = DEFAULT_SERVICES }) {
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const wordRefs = useRef([]);
  const wordHighlightRefs = useRef([]);
  const cardRefs = useRef([]);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const pillars = useMemo(() => {
    const source = services && services.length > 0 ? services : DEFAULT_SERVICES;
    return source.map((service, index) => {
      const heading = [service.title, service.subtitle]
        .filter(Boolean)
        .join(" ")
        .trim();
      return {
        id: service.route || `service-${index}`,
        word: getStackWord(service),
        // Alternate sides: RIGHT -> LEFT -> RIGHT -> LEFT
        side: index % 2 === 0 ? "right" : "left",
        heading,
        description: service.description,
        image: service.image,
        route: service.route,
        alt: heading,
      };
    });
  }, [services]);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(mq.matches);
    update();
    if (mq.addEventListener) {
      mq.addEventListener("change", update);
      return () => mq.removeEventListener("change", update);
    }
    mq.addListener(update);
    return () => mq.removeListener(update);
  }, []);

  useEffect(() => {
    if (
      prefersReducedMotion ||
      !sectionRef.current ||
      !stageRef.current ||
      pillars.length === 0
    ) {
      return undefined;
    }

    const mm = gsap.matchMedia();

    const buildTimeline = (scrollDistance, isMobile) => {
      const ctx = gsap.context(() => {
        const words = wordRefs.current.slice(0, pillars.length).filter(Boolean);
        const highlights = wordHighlightRefs.current
          .slice(0, pillars.length)
          .filter(Boolean);
        const cards = cardRefs.current.slice(0, pillars.length).filter(Boolean);

        // Opening frame: all 4 service titles start at full bright white
        gsap.set(words, { opacity: 1, force3D: true });
        gsap.set(highlights, {
          scaleX: 0,
          transformOrigin: "left center",
          force3D: true,
        });

        const getStartY = (card) =>
          Math.max(
            window.innerHeight * 0.62 + (card?.offsetHeight || 380) * 0.6,
            580
          );
        const getEndY = (card) =>
          -Math.max(
            window.innerHeight * 0.62 + (card?.offsetHeight || 380) * 0.6,
            580
          );

        // Place all cards cleanly off-screen below viewport
        cards.forEach((card) => {
          gsap.set(card, {
            xPercent: isMobile ? -50 : 0,
            yPercent: -50,
            y: getStartY(card),
            opacity: 1,
            force3D: true,
          });
        });

        const DIM_OPACITY = 0.22;
        const CARD_DUR = 2.8;
        const STAGE_STEP = 2.7;
        const FIRST_START = 0.25;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: `+=${scrollDistance}`,
            pin: stageRef.current,
            scrub: 1.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // Brief opening hold showing all 4 titles in pure bright white
        tl.to({}, { duration: FIRST_START }, 0);

        // While Card 1 travels bottom -> top, all other titles
        // fade slowly & linearly from 1 -> 0.22
        const nonFirstWords = words.slice(1);
        if (nonFirstWords.length > 0) {
          tl.to(
            nonFirstWords,
            { opacity: DIM_OPACITY, duration: 1.95, ease: "none" },
            FIRST_START
          );
        }

        // Scroll-driven card travel + slow overlapping cross-fades for all services
        cards.forEach((card, idx) => {
          const cardStart = FIRST_START + idx * STAGE_STEP;

          // Card glides continuously bottom -> top on its alternating side (R -> L -> R -> L)
          if (card) {
            tl.fromTo(
              card,
              {
                xPercent: isMobile ? -50 : 0,
                yPercent: -50,
                y: () => getStartY(card),
              },
              {
                xPercent: isMobile ? -50 : 0,
                yPercent: -50,
                y: () => getEndY(card),
                duration: CARD_DUR,
                ease: "none",
              },
              cardStart
            );
          }

          // Subtle highlight wipe aligned to active word
          if (highlights[idx]) {
            tl.fromTo(
              highlights[idx],
              { scaleX: 0, transformOrigin: "left center" },
              { scaleX: 1, duration: 0.8, ease: "sine.inOut" },
              cardStart + (idx === 0 ? 0 : 0.1)
            ).to(
              highlights[idx],
              {
                scaleX: 0,
                transformOrigin: "right center",
                duration: 0.8,
                ease: "sine.inOut",
              },
              cardStart + CARD_DUR - 0.8
            );
          }

          // Overlapping cross-fade to next service title as next card enters from bottom
          if (idx < cards.length - 1) {
            const transitionStart = cardStart + STAGE_STEP - 0.3;
            tl.to(
              words[idx],
              { opacity: DIM_OPACITY, duration: 1.25, ease: "sine.inOut" },
              transitionStart
            ).to(
              words[idx + 1],
              { opacity: 1, duration: 1.25, ease: "sine.inOut" },
              transitionStart + 0.2
            );
          }
        });

        // Finale: As final card clears center/top, all earlier titles
        // slowly fade back IN together (0.22 -> 1), mirroring the opening frame
        const lastStart = FIRST_START + (cards.length - 1) * STAGE_STEP;
        const finaleStart = lastStart + CARD_DUR - 0.5;
        const nonLastWords = words.slice(0, -1);

        if (nonLastWords.length > 0) {
          tl.to(
            nonLastWords,
            { opacity: 1, duration: 1.45, ease: "none" },
            finaleStart
          );
        }

        // Comfortable breathing hold before releasing pin naturally
        tl.to({}, { duration: 0.7 }, finaleStart + 1.45);
      }, sectionRef);

      return () => {
        ctx.revert();
      };
    };

    const desktopScroll = `${Math.max(640, pillars.length * 220)}%`;
    const mobileScroll = `${Math.max(540, pillars.length * 185)}%`;

    // Desktop & laptop
    mm.add("(min-width: 901px)", () => buildTimeline(desktopScroll, false));
    // Mobile & tablet
    mm.add("(max-width: 900px)", () => buildTimeline(mobileScroll, true));

    return () => {
      mm.revert();
    };
  }, [prefersReducedMotion, pillars]);

  const handleCardClick = (route) => {
    if (route) navigate(route);
  };

  // Accessible static layout for prefers-reduced-motion users
  if (prefersReducedMotion) {
    return (
      <section
        className="w-full bg-black px-[clamp(24px,5vw,72px)] py-[clamp(72px,10vw,128px)] text-white"
        aria-label="Our core services"
      >
        <div className="mx-auto flex max-w-[1240px] flex-col gap-[clamp(56px,8vw,96px)]">
          <div className="flex flex-col items-center">
            <div className="pointer-events-none relative z-[2] mt-[clamp(48px,7vh,84px)] flex w-fit select-none flex-col items-start justify-center text-left">
              <div className="flex flex-col items-start gap-[clamp(10px,1.8vh,18px)] min-[901px]:gap-[clamp(12px,1.85vh,22px)]">
                {pillars.map((pillar) => (
                  <h2 key={pillar.id} className={WORD_TEXT_CLASS}>
                    {pillar.word}
                  </h2>
                ))}
              </div>
            </div>
          </div>

          <div className="mx-auto grid w-full max-w-[420px] grid-cols-1 gap-[clamp(24px,3vw,40px)] min-[901px]:max-w-none min-[901px]:grid-cols-2">
            {pillars.map((pillar) => (
              <article
                key={pillar.id}
                className={`group flex flex-col gap-[16px] ${
                  pillar.route ? "cursor-pointer" : "cursor-default"
                }`}
                onClick={() => handleCardClick(pillar.route)}
              >
                <div className={CARD_MEDIA_CLASS}>
                  <img
                    src={pillar.image}
                    alt={pillar.alt}
                    className={CARD_IMG_CLASS}
                  />
                </div>
                <p className="m-0 font-['Anton','Impact',sans-serif] text-[1.5rem] uppercase tracking-[0.02em] text-white">
                  {pillar.word}
                </p>
                <h3 className={CARD_HEADING_CLASS}>{pillar.heading}</h3>
                <p className={CARD_DESC_CLASS}>{pillar.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      className="relative isolate w-full overflow-x-clip bg-black text-white"
      aria-label="Our Services: Web Design, App Design, Branding, and Digital Marketing"
    >
      <div
        ref={stageRef}
        className="relative flex h-[100svh] min-h-[560px] w-full items-center justify-center overflow-hidden bg-black min-[901px]:min-h-[600px]"
      >
        {/* Subtle geometric crosshair & concentric rings backdrop */}
        <div
          className="pointer-events-none absolute inset-0 z-[1]"
          aria-hidden="true"
        >
          <span className="absolute left-1/2 top-1/2 h-[min(92vw,520px)] w-[min(92vw,520px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.14] min-[901px]:h-[min(86vh,66vw,860px)] min-[901px]:w-[min(86vh,66vw,860px)]" />
          <span className="absolute left-1/2 top-1/2 h-[min(62vw,340px)] w-[min(62vw,340px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.11] min-[901px]:h-[min(56vh,42vw,540px)] min-[901px]:w-[min(56vh,42vw,540px)]" />
          <span className="absolute bottom-0 left-1/2 top-0 w-px -translate-x-1/2 bg-white/[0.14]" />
          <span className="absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-white/[0.16]" />
          <span className="absolute left-[clamp(8px,1.4vw,24px)] top-1/2 hidden h-0 w-0 -translate-y-1/2 border-y-[5px] border-r-[26px] border-y-transparent border-r-white/[0.28] min-[901px]:block" />
          <span className="absolute right-[clamp(8px,1.4vw,24px)] top-1/2 hidden h-0 w-0 -translate-y-1/2 border-y-[5px] border-l-[26px] border-y-transparent border-l-white/[0.28] min-[901px]:block" />
        </div>

        {/* Fixed centered vertical stack of all 4 services */}
        <div className="pointer-events-none relative z-[2] mt-[clamp(48px,7vh,84px)] flex w-fit select-none flex-col items-start justify-center text-left">
          <div className="flex flex-col items-start gap-[clamp(10px,1.8vh,18px)] min-[901px]:gap-[clamp(12px,1.85vh,22px)]">
            {pillars.map((pillar, i) => (
              <div
                key={pillar.id}
                ref={(el) => {
                  wordRefs.current[i] = el;
                }}
                className="relative inline-block px-[0.06em] py-[0.04em] will-change-[opacity]"
              >
                <span
                  ref={(el) => {
                    wordHighlightRefs.current[i] = el;
                  }}
                  className="absolute inset-y-0 -inset-x-[0.04em] z-0 origin-left scale-x-0 will-change-transform"
                  aria-hidden="true"
                />
                <h2 className={WORD_TEXT_CLASS}>{pillar.word}</h2>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll-driven service cards gliding bottom -> top (RIGHT -> LEFT -> RIGHT -> LEFT) */}
        <div className="pointer-events-none absolute inset-0 z-[4]">
          {pillars.map((pillar, i) => {
            const sideClass =
              pillar.side === "left"
                ? "min-[901px]:left-[clamp(16px,2.2vw,32px)] min-[901px]:right-auto min-[1201px]:left-[clamp(22px,3.6vw,64px)]"
                : "min-[901px]:left-auto min-[901px]:right-[clamp(16px,2.2vw,32px)] min-[1201px]:right-[clamp(22px,3.6vw,64px)]";

            return (
              <article
                key={pillar.id}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className={`group pointer-events-auto absolute left-1/2 right-auto top-1/2 flex w-[min(86vw,340px)] cursor-pointer flex-col gap-[clamp(14px,1.8vh,20px)] rounded-[6px] border border-white/[0.12] bg-[rgba(8,8,8,0.88)] p-[14px] backdrop-blur-[10px] will-change-[transform,opacity] [transform:translate3d(-50%,120vh,0)] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-8 focus-visible:outline-white/70 min-[901px]:rounded-none min-[901px]:border-0 min-[901px]:bg-transparent min-[901px]:p-0 min-[901px]:backdrop-blur-none min-[901px]:[transform:translate3d(0,120vh,0)] min-[901px]:max-[1200px]:w-[clamp(210px,22vw,275px)] min-[1201px]:w-[clamp(240px,23vw,355px)] ${sideClass}`}
                onClick={() => handleCardClick(pillar.route)}
                role={pillar.route ? "link" : undefined}
                tabIndex={pillar.route ? 0 : undefined}
                onKeyDown={(e) => {
                  if (pillar.route && (e.key === "Enter" || e.key === " ")) {
                    e.preventDefault();
                    handleCardClick(pillar.route);
                  }
                }}
              >
                <div className={CARD_MEDIA_CLASS}>
                  <img
                    src={pillar.image}
                    alt={pillar.alt}
                    className={CARD_IMG_CLASS}
                  />
                </div>
                <div className="relative py-[2px]">
                  <h3 className={CARD_HEADING_CLASS}>{pillar.heading}</h3>
                  <p className={CARD_DESC_CLASS}>{pillar.description}</p>
                  {pillar.route && (
                    <span className="mt-[12px] inline-flex items-center gap-[6px] font-['WF_Visual_Sans',-apple-system,BlinkMacSystemFont,'Segoe_UI',sans-serif] text-[0.82rem] font-medium uppercase tracking-[0.04em] text-white/[0.88] transition-[gap,color] duration-[250ms] ease-in-out group-hover:gap-[10px] group-hover:text-white">
                      Explore Service <span aria-hidden="true">→</span>
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
