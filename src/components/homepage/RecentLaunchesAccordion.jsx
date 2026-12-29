import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import projTamilSiragam from "../assets/explore/PCS-PROJECT-IMG-TS1.webp";
import projGraceCabs from "../assets/explore/PCS-PROJECT-IMG-GC2.webp";
import projLhome from "../assets/explore/PCS-PROJECT-IMG-LH3.webp";
import projNibras from "../assets/explore/PCS-PROJECT-IMG-NI4.webp";

const LAUNCHES = [
  {
    id: "01",
    shortLabel: "WORLD TAMIL SIRAGAM",
    eyebrow: "WEB PLATFORM · CULTURE",
    title: "World Tamil Siragam",
    desc: "Responsive cultural community portal designed for global Tamil outreach, events, and membership engagement.",
    tags: ["Community Portal", "Global Outreach", "Events"],
    cta: "Explore Live Site",
    image: projTamilSiragam,
    url: "https://worldtamilsiragam.com/",
    accentText: "text-[#7dd3fc]",
    activeBorder: "border-[#7dd3fc]/60 shadow-[0_26px_70px_-24px_rgba(56,189,248,0.42)]",
    activeBtnBg: "bg-[#7dd3fc] text-[#051029] hover:bg-white",
    activeOverlay:
      "bg-[linear-gradient(96deg,rgba(6,18,56,0.86)_0%,rgba(10,28,78,0.48)_44%,rgba(6,16,48,0.06)_82%)]",
  },
  {
    id: "02",
    shortLabel: "GRACE CABS",
    eyebrow: "MOBILITY · BOOKING UI",
    title: "Grace Cabs",
    desc: "Optimized corporate & rental cab booking experience across mobile and tablet with seamless trip discovery.",
    tags: ["Booking Engine", "Responsive UI", "Fleet UX"],
    cta: "Explore Live Site",
    image: projGraceCabs,
    url: "https://gracecabs.com/",
    accentText: "text-[#c4b5fd]",
    activeBorder: "border-[#a78bfa]/65 shadow-[0_26px_70px_-24px_rgba(139,92,246,0.48)]",
    activeBtnBg: "bg-[#a78bfa] text-[#0f0829] hover:bg-white",
    activeOverlay:
      "bg-[linear-gradient(96deg,rgba(20,14,56,0.86)_0%,rgba(36,26,88,0.48)_44%,rgba(18,14,48,0.06)_82%)]",
  },
  {
    id: "03",
    shortLabel: "LHOME",
    eyebrow: "INTERIORS · LEAD PLATFORM",
    title: "Lhome",
    desc: "Modern home interior showcase and estimate platform uniting multi-device browsing with frictionless lead capture.",
    tags: ["Interior Showcase", "Estimate Flow", "Lead Capture"],
    cta: "Explore Live Site",
    image: projLhome,
    url: "https://lhome.co.in/",
    accentText: "text-[#5eead4]",
    activeBorder: "border-[#2dd4bf]/60 shadow-[0_26px_70px_-24px_rgba(45,212,191,0.42)]",
    activeBtnBg: "bg-[#5eead4] text-[#042126] hover:bg-white",
    activeOverlay:
      "bg-[linear-gradient(96deg,rgba(6,24,44,0.86)_0%,rgba(10,44,64,0.48)_44%,rgba(6,24,42,0.06)_82%)]",
  },
  {
    id: "04",
    shortLabel: "NIBRAS CONSULTING",
    eyebrow: "CORPORATE · STRATEGY",
    title: "Nibras Consulting",
    desc: "Executive digital presence engineered for clarity, authority, and high-trust international consulting inquiries.",
    tags: ["Brand Authority", "Corporate Web", "Lead Strategy"],
    cta: "Explore Live Site",
    image: projNibras,
    url: "https://www.nibrasconsulting.com/",
    accentText: "text-[#93c5fd]",
    activeBorder: "border-[#60a5fa]/65 shadow-[0_26px_70px_-24px_rgba(59,130,246,0.44)]",
    activeBtnBg: "bg-[#93c5fd] text-[#06153a] hover:bg-white",
    activeOverlay:
      "bg-[linear-gradient(96deg,rgba(6,16,48,0.88)_0%,rgba(16,34,84,0.48)_44%,rgba(8,18,48,0.08)_82%)]",
  },
];

export default function RecentLaunchesAccordion() {
  const navigate = useNavigate();
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const openExternal = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      aria-label="Recent launches we are proud of"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#030833_0%,#06104a_52%,#040933_100%)] py-20 text-white lg:py-24"
    >
      {/* Subtle square grid background matching reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(148,163,255,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,255,0.055)_1px,transparent_1px)] bg-[length:56px_56px] [mask-image:radial-gradient(ellipse_90%_80%_at_50%_45%,#000_40%,transparent_100%)] [-webkit-mask-image:radial-gradient(ellipse_90%_80%_at_50%_45%,#000_40%,transparent_100%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Centered Header matching Images 1 & 2 */}
        <div className="mb-12 text-center">
          <h2 className="mx-auto max-w-3xl text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-5xl">
            Recent launches we’re{" "}
            <span className="bg-gradient-to-r from-[#ff1e7a] via-[#ff3d90] to-[#f472b6] bg-clip-text pr-1 font-serif font-semibold italic text-transparent">
              proud of
            </span>
          </h2>
          <p className="mx-auto mt-3.5 max-w-xl text-[14.5px] leading-relaxed text-indigo-100/75 sm:text-[15.5px]">
            Hover any panel to preview the launch in motion and explore what
            powers each live website.
          </p>
        </div>

        {/* 4 Expanding Horizontal Accordion Panels */}
        <div
          onMouseLeave={() => setHoveredIdx(null)}
          className="flex flex-col gap-4 lg:h-[330px] lg:flex-row"
        >
          {LAUNCHES.map((item, idx) => {
            const hasSelection = hoveredIdx !== null;
            const isActive = hoveredIdx === idx;

            return (
              <article
                key={item.id}
                onMouseEnter={() => setHoveredIdx(idx)}
                onClick={() => {
                  if (window.innerWidth < 1024 || isActive) {
                    openExternal(item.url);
                  } else {
                    setHoveredIdx(idx);
                  }
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openExternal(item.url);
                  }
                }}
                aria-label={`${item.title} — ${item.eyebrow}`}
                className={`group relative cursor-pointer overflow-hidden rounded-[26px] border bg-[#060c2e] outline-none transition-[flex,border-color,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:ring-2 focus-visible:ring-cyan-300 ${
                  isActive
                    ? `${item.activeBorder} lg:flex-[3.4]`
                    : hasSelection
                      ? "border-white/15 lg:flex-[0.68] hover:border-white/30"
                      : "border-white/15 lg:flex-1 hover:border-white/30"
                } min-h-[245px] lg:min-h-0`}
              >
                {/* Full-bleed Project Image (bright & clear in both resting and active states) */}
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
                    isActive
                      ? "scale-[1.03] opacity-100 saturate-[1.08]"
                      : "scale-100 opacity-90 saturate-100 lg:opacity-95"
                  }`}
                />

                {/* Balanced Overlay Scrim (keeps artwork vivid while preserving text contrast) */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                    isActive
                      ? item.activeOverlay
                      : "bg-[linear-gradient(180deg,rgba(4,10,36,0.12)_0%,rgba(4,10,36,0.08)_46%,rgba(3,7,28,0.78)_100%)]"
                  }`}
                />

                {/* Top Corner Chrome (Always visible: index pill + circular arrow) */}
                <div className="relative z-20 flex items-center justify-between p-4 sm:p-5">
                  <span className="inline-flex h-8 items-center justify-center rounded-full border border-white/25 bg-[#040a2a]/65 px-3 text-[12px] font-bold tracking-wider text-white backdrop-blur-md">
                    {item.id}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openExternal(item.url);
                    }}
                    aria-label={`Visit ${item.title}`}
                    className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 ${
                      isActive
                        ? `${item.activeBtnBg} border-transparent shadow-lg`
                        : "border-white/25 bg-white/[0.1] text-white backdrop-blur-md hover:border-white/60 hover:bg-white/20"
                    }`}
                  >
                    <ArrowUpRight size={17} />
                  </button>
                </div>

                {/* COLLAPSED / DEFAULT VERTICAL TITLE (Desktop only when NOT active) */}
                <div
                  aria-hidden={isActive}
                  className={`pointer-events-none absolute inset-x-0 bottom-5 z-10 hidden justify-center transition-opacity duration-300 lg:flex ${
                    isActive ? "opacity-0" : "opacity-100"
                  }`}
                >
                  <span className="whitespace-nowrap text-[12px] font-bold uppercase tracking-[0.16em] text-white/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)] [writing-mode:vertical-rl] rotate-180">
                    {item.shortLabel}
                  </span>
                </div>

                {/* EXPANDED DETAILS (Visible on hover on desktop, always visible on mobile/tablet) */}
                <div
                  className={`relative z-10 flex h-[calc(100%-68px)] flex-col justify-end p-4 pt-1 transition-all duration-500 sm:p-6 sm:pt-1 ${
                    isActive
                      ? "opacity-100 translate-y-0"
                      : "opacity-100 translate-y-0 lg:pointer-events-none lg:opacity-0 lg:translate-y-4"
                  }`}
                >
                  <span
                    className={`text-[10.5px] font-bold uppercase tracking-[0.14em] ${item.accentText}`}
                  >
                    {item.eyebrow}
                  </span>
                  <h3 className="mt-1 text-xl font-bold leading-tight tracking-[-0.02em] text-white sm:text-[27px]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 max-w-md text-[13px] leading-relaxed text-slate-100/90 sm:text-[13.5px]">
                    {item.desc}
                  </p>

                  {/* Feature Tags */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/25 bg-white/[0.1] px-2.5 py-0.5 text-[10.5px] font-semibold text-white/95 backdrop-blur-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Primary Action Pill */}
                  <div className="mt-3.5">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openExternal(item.url);
                      }}
                      className="group/btn inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-[12.5px] font-bold text-[#07113b] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-white"
                    >
                      {item.cta}
                      <ArrowUpRight
                        size={15}
                        className="transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                      />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Portfolio Button */}
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => navigate("/works")}
            className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.08] px-6 py-3 text-[13.5px] font-semibold text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-white/50 hover:bg-white hover:text-[#06104a]"
          >
            View Full Portfolio
            <ArrowUpRight
              size={15}
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
