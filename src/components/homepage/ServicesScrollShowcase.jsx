import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, BrainCircuit, Sparkles, Wrench } from "lucide-react";
import { SiLaravel, SiTypescript } from "react-icons/si";

import reactLogo from "../assets/teach/react.svg";
import jsLogo from "../assets/teach/js.svg";
import nodeLogo from "../assets/teach/node.svg";
import htmlLogo from "../assets/teach/html.svg";
import cssLogo from "../assets/teach/css.svg";
import phpLogo from "../assets/teach/php.svg";
import pythonLogo from "../assets/teach/python.svg";
import djangoLogo from "../assets/teach/django.svg";
import flaskLogo from "../assets/teach/flask-svgrepo-com.svg";
import javaLogo from "../assets/teach/java.svg";
import mysqlLogo from "../assets/teach/mysql-svgrepo-com.svg";
import postgresLogo from "../assets/teach/postgresql.svg";
import mongoLogo from "../assets/teach/mongodb-svgrepo-com.svg";
import flutterLogo from "../assets/teach/flutter-svgrepo-com.svg";
import iosLogo from "../assets/teach/ios-svgrepo-com.svg";
import androidLogo from "../assets/teach/android-svgrepo-com.svg";
import seoLogo from "../assets/teach/seo-tag-search-engine-optimization-svgrepo-com.svg";
import googleAdsLogo from "../assets/teach/googleads.svg";

const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const easeInOutPower2 = (t) =>
  t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
const easeOutPower2 = (t) => 1 - (1 - t) * (1 - t);

// Timeline progress windows mirroring the reference GSAP ScrollTrigger sequence
const GALLERY_START = 0.34;
const GALLERY_END = 0.94;

const SERVICES = [
  {
    id: "01",
    shortLabel: "Web Design",
    title: "Web Design",
    subtitle: "& Development",
    route: "/webdesign",
    description:
      "We build high-performance, scalable, and visually stunning websites tailored to your business goals. From corporate websites to advanced web applications, our development approach ensures speed, security, clean UI, and a seamless user experience across all devices.",
    accent: "#38bdf8",
    glow: "rgba(56, 189, 248, 0.34)",
    secondaryGlow: "rgba(255, 0, 110, 0.22)",
    overlay:
      "linear-gradient(180deg, rgba(6,10,36,0.18) 0%, rgba(10,14,52,0.58) 54%, rgba(4,6,22,0.92) 100%)",
    activeBorder: "border-[#38bdf8]/75",
    activeShadow:
      "shadow-[0_36px_90px_rgba(2,4,18,0.72),0_0_44px_rgba(56,189,248,0.32),inset_0_1px_0_rgba(255,255,255,0.28)]",
    arrowHover: "hover:border-[#38bdf8] hover:bg-[#38bdf8] hover:text-[#041024]",
  },
  {
    id: "02",
    shortLabel: "App Design",
    title: "App Design",
    subtitle: "& Development",
    route: "/appdesign",
    description:
      "We create intuitive, fast, and robust mobile applications for Android, iOS, and cross-platform environments. Our team handles everything—from UX planning and interface design to backend development and cloud deployment—ensuring your app performs flawlessly from day one.",
    accent: "#a78bfa",
    glow: "rgba(139, 92, 246, 0.38)",
    secondaryGlow: "rgba(59, 130, 246, 0.24)",
    overlay:
      "linear-gradient(180deg, rgba(12,8,44,0.18) 0%, rgba(28,14,76,0.58) 54%, rgba(6,5,24,0.92) 100%)",
    activeBorder: "border-[#a78bfa]/75",
    activeShadow:
      "shadow-[0_36px_90px_rgba(2,4,18,0.72),0_0_44px_rgba(139,92,246,0.35),inset_0_1px_0_rgba(255,255,255,0.28)]",
    arrowHover: "hover:border-[#a78bfa] hover:bg-[#a78bfa] hover:text-[#11082d]",
  },
  {
    id: "03",
    shortLabel: "Branding",
    title: "Branding &",
    subtitle: "Creative Services",
    route: "/branding",
    description:
      "We craft strong brand identities that communicate who you are and what you stand for. Our creative services include brand strategy, logo design, UI/UX guidelines, visual systems, and complete digital branding solutions that help your business look polished and professional.",
    accent: "#f472b6",
    glow: "rgba(236, 72, 153, 0.34)",
    secondaryGlow: "rgba(124, 58, 237, 0.26)",
    overlay:
      "linear-gradient(180deg, rgba(18,8,40,0.18) 0%, rgba(44,12,72,0.58) 54%, rgba(8,5,22,0.92) 100%)",
    activeBorder: "border-[#f472b6]/75",
    activeShadow:
      "shadow-[0_36px_90px_rgba(2,4,18,0.72),0_0_44px_rgba(236,72,153,0.34),inset_0_1px_0_rgba(255,255,255,0.28)]",
    arrowHover: "hover:border-[#f472b6] hover:bg-[#f472b6] hover:text-[#21071e]",
  },
  {
    id: "04",
    shortLabel: "Marketing",
    title: "Digital",
    subtitle: "Marketing",
    route: "/digitalmarketing",
    description:
      "We help your business grow online through data-driven digital marketing strategies. From SEO and social media management to paid campaigns and content marketing, we ensure your brand reaches the right audience and converts effectively.",
    accent: "#22d3ee",
    glow: "rgba(34, 211, 238, 0.32)",
    secondaryGlow: "rgba(59, 130, 246, 0.24)",
    overlay:
      "linear-gradient(180deg, rgba(4,16,38,0.18) 0%, rgba(8,28,68,0.58) 54%, rgba(4,8,24,0.92) 100%)",
    activeBorder: "border-[#22d3ee]/75",
    activeShadow:
      "shadow-[0_36px_90px_rgba(2,4,18,0.72),0_0_44px_rgba(34,211,238,0.32),inset_0_1px_0_rgba(255,255,255,0.28)]",
    arrowHover: "hover:border-[#22d3ee] hover:bg-[#22d3ee] hover:text-[#031c26]",
  },
];

const TECH_MARQUEE_ITEMS = [
  { name: "React", img: reactLogo },
  { name: "JavaScript", img: jsLogo },
  { name: "TypeScript", Icon: SiTypescript, iconColor: "#3178C6" },
  { name: "Node.js", img: nodeLogo },
  { name: "HTML5", img: htmlLogo },
  { name: "CSS3", img: cssLogo },
  { name: "PHP", img: phpLogo },
  { name: "Laravel", Icon: SiLaravel, iconColor: "#FF2D20" },
  { name: "Python", img: pythonLogo },
  { name: "Django", img: djangoLogo },
  { name: "Flask", img: flaskLogo },
  { name: "Java", img: javaLogo },
  { name: "MySQL", img: mysqlLogo },
  { name: "PostgreSQL", img: postgresLogo },
  { name: "MongoDB", img: mongoLogo },
  { name: "Flutter", img: flutterLogo },
  { name: "iOS", img: iosLogo },
  { name: "Android", img: androidLogo },
  { name: "Machine Learning", Icon: BrainCircuit, iconColor: "#7c3aed" },
  { name: "Artificial Intelligence", Icon: Sparkles, iconColor: "#4f46e5" },
  { name: "SEO", img: seoLogo },
  { name: "Google Ads", img: googleAdsLogo },
];

// Custom glassmorphic UI artwork matching the 4 reference screenshots
function ServiceArtwork({ id }) {
  if (id === "01") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute right-5 top-5 w-[78%] rounded-xl border border-cyan-300/20 bg-[#0d1734]/90 p-3 shadow-2xl sm:right-9 sm:top-6 sm:w-[74%]">
          <div className="mb-3 flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
            <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
            <span className="h-2 w-2 rounded-full bg-[#28c840]" />
          </div>
          <div className="grid grid-cols-[0.28fr_1fr] gap-2.5">
            <div className="space-y-1.5">
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className="h-2.5 rounded bg-white/10" />
              ))}
            </div>
            <div className="space-y-2.5">
              <div className="h-10 rounded-lg bg-[#1d2d57]/80 p-2">
                <div className="mb-1.5 h-1.5 w-2/3 rounded bg-cyan-200/40" />
                <div className="h-1.5 w-1/2 rounded bg-white/15" />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="flex h-16 items-end gap-1 rounded-lg bg-[#131e3d] p-2">
                  {[45, 75, 55, 92, 65].map((h, i) => (
                    <span
                      key={i}
                      className="flex-1 rounded-t bg-gradient-to-t from-cyan-500/75 to-blue-300/95"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
                <div className="flex h-16 items-end gap-1 rounded-lg bg-[#131e3d] p-2">
                  {[70, 50, 88, 60, 42].map((h, i) => (
                    <span
                      key={i}
                      className="flex-1 rounded-t bg-gradient-to-t from-purple-500/80 to-pink-400/90"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
                <div className="flex h-16 items-end gap-1 rounded-lg bg-[#131e3d] p-2">
                  {[52, 82, 48, 72, 95].map((h, i) => (
                    <span
                      key={i}
                      className="flex-1 rounded-t bg-gradient-to-t from-sky-500/75 to-cyan-300/95"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -right-2 top-8 rounded-lg border border-cyan-300/25 bg-[#091229]/95 px-2.5 py-1.5 font-mono text-[8.5px] leading-tight text-cyan-200/90 shadow-lg">
            <div>&lt;UI responsive /&gt;</div>
            <div className="text-cyan-400/85">fps: 60 • fast</div>
          </div>
        </div>
      </div>
    );
  }

  if (id === "02") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[22%] top-6 h-[196px] w-[104px] -rotate-[8deg] rounded-[20px] border border-indigo-300/30 bg-[#141736]/92 p-2 shadow-2xl sm:h-[222px] sm:w-[118px]">
          <div className="mb-2 h-14 rounded-xl bg-gradient-to-br from-[#27245e] to-[#191c45] p-1.5">
            <svg viewBox="0 0 100 40" className="h-full w-full">
              <path
                d="M4 30 Q 25 8, 48 22 T 96 14"
                fill="none"
                stroke="#7dd3fc"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
          {[0, 1, 2, 3].map((r) => (
            <div key={r} className="mb-1.5 flex items-center gap-1.5">
              <span className="h-3.5 w-3.5 rounded-full bg-indigo-400/50" />
              <div className="flex-1 space-y-1">
                <span className="block h-1.5 w-full rounded bg-white/25" />
                <span className="block h-1 w-2/3 rounded bg-white/15" />
              </div>
            </div>
          ))}
        </div>

        <div className="absolute left-[46%] top-3 h-[206px] w-[108px] rotate-[6deg] rounded-[20px] border border-purple-300/35 bg-[#19183e]/95 p-2 shadow-2xl sm:h-[232px] sm:w-[122px]">
          <div className="mb-2 h-16 rounded-xl bg-gradient-to-br from-[#352672] to-[#1c1a48] p-1.5">
            <svg viewBox="0 0 100 40" className="h-full w-full">
              <path
                d="M4 26 Q 30 34, 52 16 T 96 10"
                fill="none"
                stroke="#c4b5fd"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
          {[0, 1, 2, 3].map((r) => (
            <div key={r} className="mb-1.5 flex items-center gap-1.5">
              <span className="h-3.5 w-3.5 rounded-full bg-violet-400/55" />
              <div className="flex-1 space-y-1">
                <span className="block h-1.5 w-full rounded bg-white/25" />
                <span className="block h-1 w-3/4 rounded bg-white/15" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (id === "03") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute right-[18%] top-[12%] h-52 w-52 rounded-full border border-pink-400/20" />
        <div className="absolute right-[24%] top-[20%] h-36 w-36 rounded-full border border-pink-400/25" />
        <svg
          viewBox="0 0 400 120"
          className="absolute inset-x-0 top-16 h-24 w-full opacity-60"
        >
          <path
            d="M0 70 Q 100 20, 200 68 T 400 48"
            fill="none"
            stroke="#f472b6"
            strokeWidth="1.5"
          />
        </svg>

        <div className="absolute left-[18%] top-8 flex items-center">
          <div className="h-20 w-10 -rotate-[22deg] rounded-lg bg-gradient-to-b from-[#fb7185] to-[#e11d74] shadow-lg sm:h-24 sm:w-12" />
          <div className="-ml-4 h-20 w-10 -rotate-[10deg] rounded-lg bg-gradient-to-b from-[#c084fc] to-[#7c3aed] shadow-lg sm:h-24 sm:w-12" />
          <div className="-ml-4 h-20 w-10 rotate-[2deg] rounded-lg bg-gradient-to-b from-[#60a5fa] to-[#3b82f6] shadow-lg sm:h-24 sm:w-12" />
          <div className="-ml-4 h-20 w-10 rotate-[14deg] rounded-lg bg-gradient-to-b from-[#67e8f9] to-[#06b6d4] shadow-lg sm:h-24 sm:w-12" />
        </div>

        <div className="absolute right-[20%] top-12 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-[#c084fc]/65 to-[#4338ca]/65 shadow-[0_0_40px_rgba(236,72,153,0.38)] backdrop-blur-sm sm:h-24 sm:w-24">
          <div className="h-10 w-10 rounded-xl border-[7px] border-[#0e1030]/85 sm:h-12 sm:w-12" />
        </div>
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute left-[14%] top-8 flex h-[150px] w-[54%] items-end gap-2 sm:gap-2.5">
        {[24, 34, 42, 54, 62, 74, 86, 98].map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-t-md bg-gradient-to-t from-[#0b274f]/90 via-[#0e5a8a]/85 to-[#22d3ee]/85"
            style={{ height: `${h}%` }}
          />
        ))}
        <svg
          viewBox="0 0 260 120"
          className="absolute inset-0 h-full w-full overflow-visible"
        >
          <path
            d="M6 98 L45 84 L85 74 L125 56 L165 44 L210 22 L252 6"
            fill="none"
            stroke="#5eead4"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="absolute right-[10%] top-14 flex h-20 w-20 items-center justify-center rounded-full sm:h-24 sm:w-24">
        <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90">
          <circle
            cx="40"
            cy="40"
            r="32"
            fill="rgba(8, 28, 58, 0.78)"
            stroke="rgba(56, 189, 248, 0.2)"
            strokeWidth="6"
          />
          <circle
            cx="40"
            cy="40"
            r="32"
            fill="none"
            stroke="#22d3ee"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="201"
            strokeDashoffset="32"
          />
        </svg>
        <span className="absolute text-sm font-bold text-cyan-200 sm:text-base">
          84%
        </span>
      </div>
    </div>
  );
}

export default function ServicesScrollShowcase() {
  const navigate = useNavigate();
  const wrapperRef = useRef(null);
  const pinRef = useRef(null);
  const canvasRef = useRef(null);
  const stageRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 });

  const [progress, setProgress] = useState(0);
  const [viewportW, setViewportW] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1280
  );
  const isMobile = viewportW <= 767;

  useEffect(() => {
    const onResize = () => setViewportW(window.innerWidth);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Scroll-driven timeline progress (zero GSAP needed)
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || isMobile) {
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
      setProgress(clamp(-rect.top / scrollable, 0, 1));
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

  // Procedural floating IT particle & neural-network canvas (desktop & tablet only)
  useEffect(() => {
    const canvas = canvasRef.current;
    const host = wrapperRef.current;
    if (!canvas || !host || isMobile) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;
    let isVisible = false;

    const count = window.innerWidth >= 1200 ? 60 : 38;
    const linkDist = window.innerWidth >= 1200 ? 155 : 125;

    const particles = Array.from({ length: count }, (_, idx) => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00028,
      vy: (Math.random() - 0.5) * 0.00024,
      r: idx % 7 === 0 ? 2.4 : 1.1 + Math.random() * 1.1,
      hue: idx % 3 === 0 ? "cyan" : idx % 3 === 1 ? "violet" : "blue",
      phase: Math.random() * Math.PI * 2,
    }));

    const colorMap = {
      cyan: "56, 189, 248",
      violet: "167, 139, 250",
      blue: "96, 165, 250",
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = pinRef.current?.getBoundingClientRect();
      width = Math.max(1, Math.round(rect?.width || window.innerWidth));
      height = Math.max(1, Math.round(rect?.height || window.innerHeight));
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (t) => {
      if (!isVisible) {
        rafId = null;
        return;
      }

      const m = mouseRef.current;
      m.x += (m.tx - m.x) * 0.05;
      m.y += (m.ty - m.y) * 0.05;

      ctx.clearRect(0, 0, width, height);

      const mxPx = m.x * 26;
      const myPx = m.y * 18;

      const pts = particles.map((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -0.04) p.x = 1.04;
        if (p.x > 1.04) p.x = -0.04;
        if (p.y < -0.04) p.y = 1.04;
        if (p.y > 1.04) p.y = -0.04;

        const px = p.x * width + mxPx * (0.4 + p.r * 0.25);
        const py = p.y * height + myPx * (0.4 + p.r * 0.25);
        const twinkle = 0.45 + 0.55 * Math.sin(t * 0.0014 + p.phase);
        return { px, py, rgb: colorMap[p.hue], r: p.r, a: twinkle };
      });

      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j];
          const dist = Math.hypot(a.px - b.px, a.py - b.py);
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * 0.16;
            ctx.strokeStyle = `rgba(125, 165, 255, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(a.px, a.py);
            ctx.lineTo(b.px, b.py);
            ctx.stroke();
          }
        }
      }

      for (let i = 0; i < pts.length; i++) {
        const pt = pts[i];
        ctx.fillStyle = `rgba(${pt.rgb}, ${(pt.a * 0.72).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(pt.px, pt.py, pt.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (stageRef.current && window.innerWidth >= 1025) {
        stageRef.current.style.transform = `perspective(1600px) rotateY(${(
          m.x * 2.2
        ).toFixed(2)}deg) rotateX(${(-m.y * 1.4).toFixed(2)}deg)`;
      }

      rafId = requestAnimationFrame(draw);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !rafId) {
          resize();
          rafId = requestAnimationFrame(draw);
        }
      },
      { rootMargin: "200px 0px" }
    );
    observer.observe(host);

    resize();
    window.addEventListener("resize", resize);

    return () => {
      isVisible = false;
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [isMobile]);

  const handleMouseMove = (e) => {
    if (viewportW < 1025) return;
    const rect = pinRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseRef.current.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    mouseRef.current.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  };

  const handleMouseLeave = () => {
    mouseRef.current.tx = 0;
    mouseRef.current.ty = 0;
  };

  // Timeline choreography matching reference GSAP stages
  const total = SERVICES.length;
  const maxPos = total - 1;
  const isTablet = viewportW >= 768 && viewportW <= 1024;

  const headingPhase = easeInOutPower2(clamp((progress - 0.04) / 0.24, 0, 1));
  const startScale = isTablet ? 1.24 : 1.44;
  const headerScale = startScale - headingPhase * (startScale - 1);
  const headerY = (1 - headingPhase) * 26; // vh offset from dead center to top resting slot

  const stageReveal = easeOutPower2(clamp((progress - 0.2) / 0.14, 0, 1));
  const hudReveal = easeOutPower2(clamp((progress - 0.24) / 0.12, 0, 1));

  const galleryP = clamp(
    (progress - GALLERY_START) / (GALLERY_END - GALLERY_START),
    0,
    1
  );
  const pos = galleryP * maxPos;
  const activeIdx = clamp(Math.round(pos), 0, maxPos);
  const activeService = SERVICES[activeIdx];
  const interactive = isMobile || progress > 0.26;

  const spacing = isTablet
    ? clamp(viewportW * 0.5, 340, 460)
    : clamp(viewportW * 0.37, 390, 560);

  const scrollToService = (index) => {
    const el = wrapperRef.current;
    if (!el || isMobile) return;
    const scrollable = Math.max(el.offsetHeight - window.innerHeight, 1);
    const sectionTop = el.getBoundingClientRect().top + window.scrollY;
    const ratio = maxPos > 0 ? index / maxPos : 0;
    const targetP = GALLERY_START + ratio * (GALLERY_END - GALLERY_START);
    window.scrollTo({
      top: sectionTop + targetP * scrollable,
      behavior: "smooth",
    });
  };

  const handleCardClick = (service, index) => {
    if (isMobile || index === activeIdx) {
      navigate(service.route);
    } else {
      scrollToService(index);
    }
  };

  return (
    <>
      <section
        ref={wrapperRef}
        id="services-showcase"
        aria-label="PCS Software Solutions Services"
        className={`relative z-[3] w-full overflow-x-clip bg-[#040615] ${
          isMobile ? "h-auto" : "h-[440vh] lg:h-[500vh]"
        }`}
      >
        <div
          ref={pinRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className={`flex w-full flex-col items-center overflow-hidden bg-[linear-gradient(180deg,#040615_0%,#070b24_48%,#040614_100%)] text-white ${
            isMobile
              ? "relative justify-start gap-7 px-4 py-16"
              : "sticky top-0 h-screen min-h-[600px] justify-between gap-[clamp(10px,1.8vh,22px)] px-6 pb-[max(clamp(20px,3vh,36px),env(safe-area-inset-bottom,0px))] pt-[clamp(90px,11vh,118px)]"
          }`}
        >
          {/* Deep midnight-navy atmospheric base */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_80%_55%_at_50%_0%,rgba(44,52,138,0.32)_0%,transparent_70%),radial-gradient(ellipse_70%_45%_at_50%_100%,rgba(18,22,68,0.5)_0%,transparent_72%)]"
          />

          {/* Receding perspective cyber grid floor */}
          {!isMobile && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-[25%] -right-[25%] -bottom-[18%] z-[1] h-[62%] bg-[linear-gradient(rgba(96,165,250,0.09)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.09)_1px,transparent_1px)] bg-[length:56px_56px] [mask-image:linear-gradient(180deg,transparent_0%,rgba(0,0,0,0.65)_45%,rgba(0,0,0,0.15)_100%)] [-webkit-mask-image:linear-gradient(180deg,transparent_0%,rgba(0,0,0,0.65)_45%,rgba(0,0,0,0.15)_100%)] [transform:perspective(520px)_rotateX(68deg)]"
            />
          )}

          {/* Volumetric service-reactive glow orbs */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[52%] z-[1] h-[min(520px,55vh)] w-[min(820px,75vw)] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[72px] transition-[background] duration-700"
            style={{
              background: `radial-gradient(circle, ${activeService.glow} 0%, rgba(16,17,102,0.08) 54%, transparent 74%)`,
            }}
          />
          {!isMobile && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-[8%] top-[28%] z-[1] h-[min(420px,46vh)] w-[min(520px,46vw)] rounded-full blur-[72px] transition-[background] duration-700"
              style={{
                background: `radial-gradient(circle, ${activeService.secondaryGlow} 0%, transparent 68%)`,
              }}
            />
          )}

          {/* Procedural digital particles & constellation network canvas */}
          {!isMobile && (
            <canvas
              ref={canvasRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[2] h-full w-full"
            />
          )}

          {/* Scroll-driven Header */}
          <div
            className="relative z-[12] mx-auto w-full max-w-[1120px] shrink-0 text-center will-change-transform"
            style={
              isMobile
                ? undefined
                : {
                    transform: `translate3d(0, ${headerY}vh, 0) scale(${headerScale})`,
                  }
            }
          >
            <div className="mb-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#94a3ff]/30 bg-white/[0.07] px-4 py-1.5 text-[12.5px] font-semibold text-[#e2e8ff] backdrop-blur-md">
                <Wrench size={14} className="text-sky-300" />
                Services
              </span>
            </div>
            <h2 className="m-0 font-sans text-[clamp(1.6rem,2.65vw,2.5rem)] font-semibold leading-[1.16] tracking-[-0.025em] text-slate-50">
              From idea to{" "}
              <span className="bg-[linear-gradient(95deg,#38bdf8_0%,#a78bfa_50%,#f472b6_100%)] bg-clip-text pr-1 font-serif font-semibold italic text-transparent">
                execution
              </span>
              , we’ve got you covered.
            </h2>
          </div>

          {/* 3D Perspective Service Cards Stage */}
          <div
            className={`relative z-[6] flex w-full items-center justify-center will-change-transform ${
              isMobile
                ? "flex-none"
                : "min-h-0 flex-1 max-h-[460px]"
            }`}
            style={
              isMobile
                ? undefined
                : {
                    opacity: stageReveal,
                    transform: `translate3d(0, ${(1 - stageReveal) * 64}px, 0) scale(${0.92 + stageReveal * 0.08})`,
                    pointerEvents: interactive ? "auto" : "none",
                  }
            }
          >
            <div
              ref={stageRef}
              className={`relative flex w-full will-change-transform ${
                isMobile
                  ? "flex-col items-stretch gap-4"
                  : "h-full items-center justify-center [perspective:1600px] [transform-style:preserve-3d]"
              }`}
            >
              {SERVICES.map((service, index) => {
                const d = index - pos;
                const absD = Math.abs(d);
                const clampedD = clamp(d, -2.4, 2.4);

                const tx =
                  clampedD * spacing -
                  Math.sign(clampedD) * Math.max(0, absD - 1) * 40;
                const ty = Math.min(absD * 18, 44);
                const tz = -Math.min(absD * 150, 320);
                const ry = clamp(-d * (isTablet ? 20 : 25), -36, 36);
                const sc = clamp(1 - absD * (isTablet ? 0.22 : 0.24), 0.52, 1);
                const op = clamp(1 - absD * 0.42, 0.16, 1);
                const bright = clamp(1 - absD * 0.24, 0.56, 1);
                const zIdx = 20 - Math.round(absD * 5);
                const isCurrent = isMobile || absD < 0.42;

                return (
                  <article
                    key={service.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => handleCardClick(service, index)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        navigate(service.route);
                      }
                    }}
                    aria-label={`${service.title} ${service.subtitle}`}
                    className={`group overflow-hidden rounded-[26px] border bg-[#0a0e2a]/85 outline-none transition-[box-shadow,border-color] duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 ${
                      isMobile
                        ? "relative min-h-[300px] w-full border-[#94a3ff]/30 shadow-[0_18px_42px_rgba(2,4,18,0.52)]"
                        : `absolute h-[min(100%,clamp(255px,46vh,415px))] w-[clamp(330px,34vw,500px)] cursor-pointer origin-center [backface-visibility:hidden] will-change-transform ${
                            isCurrent
                              ? `${service.activeBorder} ${service.activeShadow}`
                              : "border-[#a5b4fc]/20 shadow-[0_32px_72px_rgba(2,4,18,0.62),inset_0_1px_0_rgba(255,255,255,0.14)]"
                          }`
                    }`}
                    style={
                      isMobile
                        ? undefined
                        : {
                            transform: `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, ${tz.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg) scale(${sc.toFixed(3)})`,
                            opacity: op,
                            filter: `brightness(${bright.toFixed(2)})`,
                            zIndex: zIdx,
                            pointerEvents: absD < 1.6 ? "auto" : "none",
                          }
                    }
                  >
                    {/* Custom glassmorphic UI artwork + readability overlay */}
                    <div aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden">
                      <div
                        className={`h-full w-full transition-transform duration-700 ease-out ${
                          isCurrent ? "group-hover:scale-[1.04]" : ""
                        }`}
                      >
                        <ServiceArtwork id={service.id} />
                      </div>
                      <div
                        className="absolute inset-0 z-[1]"
                        style={{ background: service.overlay }}
                      />
                    </div>

                    {/* Subtle glass edge sheen */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-[2] rounded-[26px] bg-[linear-gradient(135deg,rgba(255,255,255,0.18)_0%,rgba(255,255,255,0)_38%,rgba(255,255,255,0.06)_100%)] opacity-70"
                    />

                    {/* Card Content */}
                    <div className="relative z-[3] flex h-full flex-col justify-between p-5 text-white sm:p-[clamp(20px,2.8vh,28px)]">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center justify-center rounded-full border border-white/25 bg-[#060a20]/60 px-3 py-1 text-[12px] font-semibold tracking-[0.14em] text-slate-200 backdrop-blur-md">
                          {service.id}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(service.route);
                          }}
                          aria-label={`Explore ${service.title} ${service.subtitle}`}
                          className={`flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:translate-x-0.5 ${service.arrowHover}`}
                        >
                          <ArrowRight size={17} className="-rotate-45" />
                        </button>
                      </div>

                      <div className="flex flex-col items-start gap-2.5 text-left">
                        <h3 className="m-0 flex flex-col text-[clamp(1.45rem,2.15vw,2.05rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-white">
                          <span>{service.title}</span>
                          <span className="font-medium text-[#e2e8ff]/90">
                            {service.subtitle}
                          </span>
                        </h3>
                        <p
                          className={`m-0 text-[clamp(0.82rem,0.94vw,0.93rem)] font-light leading-[1.5] text-slate-200/90 transition-opacity duration-300 ${
                            isMobile ? "" : "line-clamp-3"
                          } ${isCurrent ? "opacity-95" : "opacity-45"}`}
                        >
                          {service.description}
                        </p>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(service.route);
                          }}
                          className="group/cta mt-1 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/[0.12] px-4 py-2 text-[12.5px] font-medium text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-[#0b0e2e]"
                        >
                          <span>Explore Service</span>
                          <span
                            aria-hidden="true"
                            className="transition-transform duration-200 group-hover/cta:translate-x-1"
                          >
                            →
                          </span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Interactive Bottom HUD (Pills + Progress + Counter) */}
          {!isMobile && (
            <div
              className="relative z-[14] flex w-full max-w-[1040px] shrink-0 flex-wrap items-center justify-between gap-4 pt-1 will-change-transform"
              style={{
                opacity: hudReveal,
                transform: `translate3d(0, ${(1 - hudReveal) * 24}px, 0)`,
                pointerEvents: interactive ? "auto" : "none",
              }}
            >
              <div
                role="tablist"
                aria-label="Services navigation"
                className="flex flex-wrap items-center gap-2"
              >
                {SERVICES.map((service, index) => {
                  const isActive = index === activeIdx;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      role="tab"
                      aria-current={isActive ? "true" : undefined}
                      onClick={() => scrollToService(index)}
                      className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[12px] font-medium backdrop-blur-md transition-all duration-200 ${
                        isActive
                          ? "border-[#7dd3fc]/70 bg-[#6366f1]/25 text-white shadow-[0_0_20px_rgba(56,189,248,0.24)]"
                          : "border-[#94a3ff]/20 bg-[#0c1030]/60 text-slate-300/75 hover:border-[#94a3ff]/50 hover:text-white"
                      }`}
                    >
                      <span className="text-[10px] tracking-[0.1em] opacity-80">
                        {service.id}
                      </span>
                      <span className={isTablet ? "hidden" : "inline"}>
                        {service.shortLabel}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-3.5">
                <div
                  aria-hidden="true"
                  className="relative h-[2px] w-[clamp(90px,12vw,170px)] overflow-hidden rounded-full bg-white/15"
                >
                  <span
                    className="absolute inset-0 origin-left rounded-full bg-[linear-gradient(90deg,#38bdf8,#a78bfa,#f472b6)] transition-transform duration-150"
                    style={{ transform: `scaleX(${clamp(pos / maxPos, 0, 1)})` }}
                  />
                </div>
                <span className="whitespace-nowrap text-[12px] font-semibold tracking-[0.14em] text-slate-200 tabular-nums">
                  {activeService.id} / 0{total}
                </span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Bottom Official-Logo Technology Marquee (pure Tailwind, zero CSS file) */}
      <section
        aria-label="Technologies we use"
        className="pcs-pause-hover relative z-[4] w-full overflow-hidden border-y border-slate-900/10 bg-white py-4 sm:py-5"
      >
        <div className="pcs-marquee-mask w-full overflow-hidden">
          <div className="animate-marquee flex w-max flex-row items-center will-change-transform">
            {[0, 1].map((dup) => (
              <div
                key={dup}
                aria-hidden={dup === 1 ? "true" : undefined}
                className="flex shrink-0 items-center gap-3 pr-3 sm:gap-4 sm:pr-4"
              >
                {TECH_MARQUEE_ITEMS.map((tech) => {
                  const IconComp = tech.Icon;
                  return (
                    <div
                      key={`${dup}-${tech.name}`}
                      className="flex shrink-0 select-none items-center gap-2.5 whitespace-nowrap rounded-[14px] border border-indigo-500/15 bg-gradient-to-br from-white to-[#f4f6ff] py-2.5 pl-3 pr-4 shadow-[0_4px_16px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.95)] transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.04] hover:border-indigo-500/40 hover:bg-white hover:shadow-[0_12px_26px_rgba(79,70,229,0.14)]"
                    >
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center sm:h-7 sm:w-7">
                        {tech.img ? (
                          <img
                            src={tech.img}
                            alt={dup === 0 ? `${tech.name} logo` : ""}
                            decoding="async"
                            className="block h-5 w-5 object-contain sm:h-6 sm:w-6"
                          />
                        ) : (
                          <IconComp
                            size={22}
                            color={tech.iconColor}
                            aria-hidden="true"
                          />
                        )}
                      </span>
                      <span className="font-sans text-[13px] font-medium leading-none tracking-[-0.01em] text-[#14183d] sm:text-[14.5px]">
                        {tech.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
