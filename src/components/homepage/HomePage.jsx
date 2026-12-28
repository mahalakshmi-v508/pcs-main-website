import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Globe,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Palette,
  Phone,
  Play,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  TrendingUp,
  X,
} from "lucide-react";

import heroBg from "../assets/hero-pcs-bg.jpg";
import aboutStudio3d from "../assets/about-studio-3d.png";
import srvWebImg from "../assets/services-v2/service-web.jpg";
import srvAppImg from "../assets/services-v2/service-app.jpg";
import srvBrandImg from "../assets/services-v2/service-brand.jpg";
import srvMarketingImg from "../assets/services-v2/service-marketing.jpg";
import WaterRippleHero from "./WaterRippleHero";
import HeroCodeLaptop3D from "./HeroCodeLaptop3D";
import projTamilSiragam from "../assets/explore/PCS-PROJECT-IMG-TS1.webp";
import projGraceCabs from "../assets/explore/PCS-PROJECT-IMG-GC2.webp";
import projLhome from "../assets/explore/PCS-PROJECT-IMG-LH3.webp";
import projNibras from "../assets/explore/PCS-PROJECT-IMG-NI4.webp";

/* --------------------------------------------------------------------------
   DATA
   -------------------------------------------------------------------------- */
const MARQUEE_ITEMS = [
  "Custom Software Development",
  "Web Applications",
  "Mobile Apps",
  "Cloud Solutions",
  "IT Consulting",
  "Digital Transformation",
  "GST Billing POS",
  "Fleet & Cab ERP",
  "Boutique ERP",
  "UI / UX Systems",
];

const SERVICES = [
  {
    id: "web",
    num: "01",
    title: "Web Design & Engineering",
    short: "Fast, scalable websites and full-stack web apps built for clarity, SEO, and effortless conversion across every screen.",
    tags: ["Corporate Sites", "Custom Web Apps", "E-Commerce", "REST APIs"],
    route: "/webdesign",
    url: "pcstech.in/web-systems",
    previewLabel: "Responsive Architecture",
    outcome: "Sub-second load times & clean React/Node architecture.",
  },
  {
    id: "app",
    num: "02",
    title: "App Design & Development",
    short: "Native-feel Android, iOS, and cross-platform mobile applications covering UX flows, backend APIs, and store launch.",
    tags: ["Flutter", "React Native", "Android & iOS", "Cloud Sync"],
    route: "/appdesign",
    url: "pcstech.in/mobile-apps",
    previewLabel: "Cross-Platform Mobile",
    outcome: "Smooth 60fps booking, tracking & customer experiences.",
  },
  {
    id: "brand",
    num: "03",
    title: "Branding & Creative Systems",
    short: "Distinct visual identities, logos, typography scales, and UI guidelines that make ambitious businesses immediately recognizable.",
    tags: ["Logo & Identity", "Design Systems", "Social Assets", "Pitch Decks"],
    route: "/branding",
    url: "pcstech.in/brand-systems",
    previewLabel: "Visual Identity Kit",
    outcome: "Consistent design language across web, print & social.",
  },
  {
    id: "marketing",
    num: "04",
    title: "Digital Marketing & Growth",
    short: "Measurable SEO, targeted Google Ads, and content strategies engineered to bring qualified leads directly to your business.",
    tags: ["Technical SEO", "Google Ads", "Social Growth", "Analytics"],
    route: "/digitalmarketing",
    url: "pcstech.in/growth-lab",
    previewLabel: "Conversion Analytics",
    outcome: "Data-backed campaigns focused on real business ROI.",
  },
];

const PRODUCTS = [
  {
    id: "billing",
    label: "Billing Software",
    kicker: "Retail POS & GST Compliance",
    title: "Smart Billing & Inventory POS",
    desc: "Streamline retail checkout with barcode billing, automated CGST/SGST/IGST splits, customer credit ledgers, thermal printing, and one-click WhatsApp invoices.",
    features: [
      "3x faster POS counter checkout with thermal print support",
      "Real-time low-stock safety alerts & supplier purchase logs",
      "Automated WhatsApp PDF invoices & payment reminders",
      "Cashier role permissions with daily gross profit reports",
    ],
    demoRoute: "/billing-software-demo",
    detailsRoute: "/productdetails/4",
    hasLiveDemo: true,
    windowTitle: "PCS Billing POS · Counter 01",
    stats: {
      today: [
        { lbl: "Today's Sales", val: "₹1,25,400", delta: "+18.4% vs avg" },
        { lbl: "GST Invoices", val: "156", delta: "100% synced" },
        { lbl: "Net Profit", val: "₹69,200", delta: "Live ledger" },
      ],
      month: [
        { lbl: "Monthly Sales", val: "₹34.8L", delta: "+27.1% MoM" },
        { lbl: "GST Filed", val: "4,320", delta: "Zero mismatch" },
        { lbl: "Repeat Buyers", val: "72%", delta: "Auto reminders" },
      ],
    },
    columns: ["Invoice", "Customer", "Status"],
    rows: [
      { c1: "#INV-2048 · ₹4,820", c2: "Walk-in Retail", tag: "Paid · UPI", tone: "green" },
      { c1: "#INV-2049 · ₹12,600", c2: "Sri Murugan Mart", tag: "WhatsApp Sent", tone: "blue" },
      { c1: "#INV-2050 · ₹2,190", c2: "Credit Ledger", tag: "Due in 7d", tone: "pink" },
    ],
    progressLbl: "Daily Target Achieved",
    progressPct: 84,
  },
  {
    id: "cabz",
    label: "CABZ Management",
    kicker: "Smart Fleet & Dispatch ERP",
    title: "CABZ Fleet & Booking Platform",
    desc: "Built for taxi operators and corporate transport teams — combining live GPS tracking, automated driver assignment, multi-fleet tariffs, and monthly GST billing.",
    features: [
      "Real-time GPS tracking with live passenger ETA updates",
      "Automated driver dispatch, KYC & shift payout tracking",
      "Corporate client credit accounts & consolidated invoicing",
      "Hatchback, sedan, SUV & luxury tariff management",
    ],
    demoRoute: "/cabz-management-demo",
    detailsRoute: "/productdetails/11",
    hasLiveDemo: true,
    windowTitle: "CABZ Dispatch Console · Live",
    stats: {
      today: [
        { lbl: "Trips Today", val: "148", delta: "+14% vs avg" },
        { lbl: "Active Drivers", val: "120", delta: "On route" },
        { lbl: "Fleet Online", val: "118", delta: "98.3% ready" },
      ],
      month: [
        { lbl: "Total Bookings", val: "3,920", delta: "+24% monthly" },
        { lbl: "Corporate Rides", val: "860", delta: "GST billed" },
        { lbl: "Avg ETA", val: "4.2 min", delta: "Auto dispatch" },
      ],
    },
    columns: ["Trip & Route", "Fleet Type", "State"],
    rows: [
      { c1: "Tenkasi → Madurai", c2: "Sedan · TN-76", tag: "Live · 18m", tone: "green" },
      { c1: "Corp Airport Drop", c2: "SUV · Verified", tag: "Assigned", tone: "blue" },
      { c1: "City Shuttle #09", c2: "Hatchback", tag: "Scheduled", tone: "pink" },
    ],
    progressLbl: "Fleet Utilization Rate",
    progressPct: 91,
  },
  {
    id: "boutique",
    label: "Boutique & Billing",
    kicker: "Designer Studio & Couture ERP",
    title: "Boutique & Billing Management",
    desc: "Purpose-built for bridal studios and fashion boutiques with Super Admin, Store Admin, and Cashier roles, custom sizing profiles, tailor tracking, and advance tokens.",
    features: [
      "Multi-role security for Super Admin, Admin & Cashier",
      "Digital customer body measurements & tailor deadlines",
      "Advance booking token receipts & balance settlement",
      "Integrated GST POS counter & bridal showcase catalog",
    ],
    demoRoute: "/padmavathu-boutique-demo",
    detailsRoute: "/productdetails/12",
    hasLiveDemo: true,
    windowTitle: "Boutique Studio · Orders & POS",
    stats: {
      today: [
        { lbl: "Bridal Orders", val: "42", delta: "6 trials today" },
        { lbl: "Tokens Held", val: "₹2,84,000", delta: "Tracked" },
        { lbl: "On-Time Rate", val: "99%", delta: "Tailor queue" },
      ],
      month: [
        { lbl: "Monthly Orders", val: "184", delta: "+31% festive" },
        { lbl: "Collections", val: "₹18.6L", delta: "Split UPI/Card" },
        { lbl: "Repeat Brides", val: "64%", delta: "Referrals" },
      ],
    },
    columns: ["Order", "Stage", "Status"],
    rows: [
      { c1: "Bridal Lehenga #B-18", c2: "Master Tailor", tag: "Trial Ready", tone: "green" },
      { c1: "Custom Blouse Set", c2: "Zari Work", tag: "In Progress", tone: "blue" },
      { c1: "Token Receipt #412", c2: "POS Counter", tag: "Advance Paid", tone: "pink" },
    ],
    progressLbl: "Monthly Delivery Queue",
    progressPct: 78,
  },
  {
    id: "lms",
    label: "LMS Platform",
    kicker: "Digital Academy & Courses",
    title: "Learning Management System",
    desc: "Launch an online training platform with public course browsing, secure enrollment, Live/Recorded/Offline learning modes, auto-certificates, and an AI course assistant.",
    features: [
      "Role-based portals for Learners, Admins & Super Admins",
      "Recorded, Live & Offline session progress tracking",
      "Automated completion certificates ready to download",
      "Integrated AI chatbot scoped to your course catalog",
    ],
    demoRoute: null,
    detailsRoute: "/productdetails/7",
    hasLiveDemo: false,
    windowTitle: "PCS LMS · Learner Dashboard",
    stats: {
      today: [
        { lbl: "Learning Modes", val: "03", delta: "Live · Rec · Off" },
        { lbl: "Certificates", val: "Auto", delta: "Instant PDF" },
        { lbl: "Access Control", val: "RBAC", delta: "3 Role Tiers" },
      ],
      month: [
        { lbl: "Active Learners", val: "1,420", delta: "+19% enrolled" },
        { lbl: "Avg Completion", val: "88%", delta: "Cohort tracked" },
        { lbl: "AI Queries", val: "6.4k", delta: "24/7 course help" },
      ],
    },
    columns: ["Track", "Mode", "Progress"],
    rows: [
      { c1: "Full-Stack React", c2: "Live Cohort", tag: "Module 7/9", tone: "green" },
      { c1: "Python & AI Lab", c2: "Recorded", tag: "Completed", tone: "blue" },
      { c1: "Java Enterprise", c2: "Offline Batch", tag: "Active", tone: "pink" },
    ],
    progressLbl: "Average Cohort Completion",
    progressPct: 88,
  },
];

const WORKS = [
  {
    id: 1,
    title: "World Tamil Siragam",
    category: "Web Platform · Culture",
    year: "Live",
    desc: "Responsive cultural community portal designed for global Tamil outreach, events, and membership engagement.",
    image: projTamilSiragam,
    url: "https://worldtamilsiragam.com/",
  },
  {
    id: 2,
    title: "Grace Cabs",
    category: "Mobility · Booking UI",
    year: "Live",
    desc: "Optimized corporate & rental cab booking experience across mobile and tablet with seamless trip discovery.",
    image: projGraceCabs,
    url: "https://gracecabs.com/",
  },
  {
    id: 3,
    title: "Lhome",
    category: "Interiors · Lead Platform",
    year: "Live",
    desc: "Modern home interior showcase and estimate platform uniting multi-device browsing with frictionless lead capture.",
    image: projLhome,
    url: "https://lhome.co.in/",
  },
  {
    id: 4,
    title: "Nibras Consulting",
    category: "Corporate · Strategy",
    year: "Live",
    desc: "Executive digital presence engineered for clarity, authority, and high-trust international consulting inquiries.",
    image: projNibras,
    url: "https://www.nibrasconsulting.com/",
  },
];

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Discover & Frame",
    desc: "We align on business goals, target users, technical scope, and measurable success criteria before a single line is written.",
    deliverable: "Product Roadmap",
  },
  {
    num: "02",
    title: "Architect & Design",
    desc: "Interactive wireframes, scalable system design, and sharp UI tokens engineered for speed, clarity, and brand authority.",
    deliverable: "UI System & Flows",
  },
  {
    num: "03",
    title: "Build & Validate",
    desc: "Clean full-stack sprints with continuous staging reviews, performance checks, and thorough cross-device QA testing.",
    deliverable: "Production Release",
  },
  {
    num: "04",
    title: "Launch & Scale",
    desc: "Smooth cloud deployment, analytics instrumentation, SEO readiness, and long-term iteration as your business grows.",
    deliverable: "Growth Support",
  },
];

const REVIEWS = [
  {
    brand: "Lhome",
    text: "The Lhome project was executed beautifully. The team understood our vision for a modern and welcoming home platform and delivered a clean, user-friendly website. From layout to performance, everything feels perfect.",
    name: "Tony Rosario",
    role: "Rio Business Solutions",
  },
  {
    brand: "Nibras",
    text: "The Nibras project was handled with great clarity and professionalism. The team understood our startup requirements perfectly and delivered a high-quality product on time. The overall experience was smooth and stress-free.",
    name: "Nausheen",
    role: "Nibras Consulting",
  },
  {
    brand: "Tamil Siragam",
    text: "The World Tamil Siragam project was handled with great responsibility and cultural understanding. The team was highly responsive and ensured every stage of development aligned with our vision. The final outcome met all our expectations.",
    name: "Gopi Ramesh",
    role: "World Tamil Siragam",
  },
  {
    brand: "Grace Cabs",
    text: "The Grace Cabs project stood out for its strong development approach and attention to detail. The booking flow, performance, and UI were well optimized, making the platform smooth and reliable for users.",
    name: "Robert Jeyakumar",
    role: "Grace Cabs",
  },
];

const TAG_TONE = {
  green: "bg-emerald-400/15 text-emerald-300 border border-emerald-400/20",
  blue: "bg-sky-400/15 text-sky-300 border border-sky-400/20",
  pink: "bg-pcs-accent/20 text-pink-300 border border-pcs-accent/30",
};

const GRAD_TEXT = "bg-gradient-to-r from-pcs-navy via-[#3c1b8a] to-pcs-accent bg-clip-text text-transparent";
const GRAD_TEXT_LIGHT = "bg-gradient-to-r from-white via-indigo-200 to-pink-400 bg-clip-text text-transparent";

/* --------------------------------------------------------------------------
   COMPONENT
   -------------------------------------------------------------------------- */
export default function HomePage() {
  const navigate = useNavigate();
  const rootRef = useRef(null);
  const heroRef = useRef(null);

  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [activeProductIdx, setActiveProductIdx] = useState(0);
  const [statsRange, setStatsRange] = useState("today");
  const [activeWorkIdx, setActiveWorkIdx] = useState(0);
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [reviewIdx, setReviewIdx] = useState(0);
  const [aboutTilt, setAboutTilt] = useState({ rx: 0, ry: 0, hovering: false });

  const handleAboutMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setAboutTilt({
      rx: -(py * 10),
      ry: px * 12,
      hovering: true,
    });
  };

  const handleAboutLeave = () => {
    setAboutTilt({ rx: 0, ry: 0, hovering: false });
  };

  const activeService = SERVICES[activeServiceIdx];
  const activeProduct = PRODUCTS[activeProductIdx];
  const activeStats = activeProduct.stats[statsRange];
  const activeWork = WORKS[activeWorkIdx];
  const activeWorkDomain = activeWork.url
    .replace(/^https?:\/\/(www\.)?/, "")
    .replace(/\/$/, "");
  const activeReview = REVIEWS[reviewIdx];

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const nodes = root.querySelectorAll(".pcs-reveal");
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!videoModalOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setVideoModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [videoModalOpen]);

  const openExternal = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const renderServicePreview = (serviceId) => {
    if (serviceId === "web") {
      return (
        <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/[0.04] backdrop-blur-md">
          <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[0.04] px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            <span className="ml-2 rounded-full bg-white/10 px-3 py-0.5 text-[11px] text-indigo-100/70">
              {activeService.url}
            </span>
          </div>
          <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-[1.25fr_0.75fr]">
            <div className="rounded-xl border border-white/10 bg-white/[0.05] p-4">
              <div className="mb-2.5 h-2 w-3/5 rounded-full bg-gradient-to-r from-pcs-accent to-indigo-400" />
              <div className="mb-2 h-2 w-11/12 rounded-full bg-white/20" />
              <div className="mb-4 h-2 w-3/4 rounded-full bg-white/15" />
              <div className="flex items-center gap-2">
                <span className="inline-flex rounded-full bg-white px-3 py-1 text-[10.5px] font-semibold text-pcs-dark">
                  Launch Ready
                </span>
                <span className="inline-flex rounded-full border border-white/15 px-2.5 py-1 text-[10.5px] text-indigo-100/75">
                  Responsive
                </span>
              </div>
            </div>
            <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.05] p-4">
              <span className="text-[11px] text-indigo-100/60">Lighthouse Score</span>
              <div className="my-1 flex items-baseline gap-1">
                <span className="text-3xl font-bold tracking-tight text-emerald-400">98</span>
                <span className="text-xs text-white/50">/100</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[98%] rounded-full bg-gradient-to-r from-emerald-400 to-teal-300" />
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (serviceId === "app") {
      return (
        <div className="flex items-center justify-center gap-4 py-1">
          <div className="w-40 rounded-[26px] border-2 border-white/20 bg-[#0b0e2a] p-3 shadow-2xl">
            <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-white/25" />
            <div className="mb-2.5 rounded-xl border border-white/15 bg-gradient-to-br from-pcs-accent/30 to-indigo-500/25 p-3">
              <div className="text-[10px] text-indigo-100/75">Live Tracking</div>
              <div className="mt-0.5 text-sm font-semibold text-white">Driver 4m away</div>
            </div>
            <div className="mb-1.5 flex items-center justify-between rounded-lg bg-white/[0.06] px-2.5 py-2 text-[11px]">
              <span className="text-indigo-100/80">iOS · Android</span>
              <span className="font-semibold text-emerald-400">60fps</span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-white/[0.06] px-2.5 py-2 text-[11px]">
              <span className="text-indigo-100/80">Push Alerts</span>
              <span className="font-semibold text-pink-400">Live</span>
            </div>
          </div>

          <div className="hidden w-40 translate-y-4 rounded-[26px] border border-white/15 bg-[#0b0e2a]/90 p-3 opacity-90 shadow-xl sm:block">
            <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-white/20" />
            <div className="mb-2 h-2 w-2/3 rounded-full bg-gradient-to-r from-pcs-accent to-indigo-400" />
            <div className="mb-4 h-2 w-5/6 rounded-full bg-white/15" />
            <div className="mb-1.5 flex items-center justify-between rounded-lg bg-white/[0.06] px-2.5 py-2 text-[11px]">
              <span className="text-indigo-100/75">Bookings</span>
              <strong className="text-white">128</strong>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-white/[0.06] px-2.5 py-2 text-[11px]">
              <span className="text-indigo-100/75">Latency</span>
              <strong className="text-emerald-400">42ms</strong>
            </div>
          </div>
        </div>
      );
    }

    if (serviceId === "brand") {
      return (
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {[
            { hex: "#03045E", cls: "bg-[#03045E] text-white" },
            { hex: "#FF006E", cls: "bg-[#FF006E] text-white" },
            { hex: "#F3F4F8", cls: "bg-[#F3F4F8] text-pcs-ink" },
            { hex: "#06071B", cls: "bg-[#06071B] text-white" },
          ].map((sw) => (
            <div
              key={sw.hex}
              className={`flex h-24 flex-col justify-end rounded-xl border border-white/15 p-3 text-[11px] font-semibold tracking-wide ${sw.cls}`}
            >
              {sw.hex}
            </div>
          ))}
          <div className="col-span-2 flex flex-wrap items-baseline justify-between gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3.5 sm:col-span-4">
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-indigo-200/60">
                Typography Pairing
              </div>
              <div className="mt-1 text-xl font-semibold tracking-tight text-white">
                Visual Sans &amp;{" "}
                <span className="font-serif italic text-pink-400">Editorial</span>
              </div>
            </div>
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-indigo-100/80">
              Aa · Bb · 01
            </span>
          </div>
        </div>
      );
    }

    return (
      <div className="rounded-2xl border border-white/15 bg-white/[0.05] p-4">
        <div className="mb-4 grid grid-cols-3 gap-2.5">
          {[
            { l: "Organic Traffic", v: "+214%" },
            { l: "Lead Quality", v: "3.8x" },
            { l: "Campaign ROI", v: "4.2x" },
          ].map((m) => (
            <div key={m.l} className="rounded-xl border border-white/10 bg-white/[0.05] p-2.5">
              <div className="text-[10.5px] text-indigo-100/60">{m.l}</div>
              <div className="mt-0.5 text-lg font-bold tracking-tight text-white">{m.v}</div>
            </div>
          ))}
        </div>
        <div className="flex h-20 items-end gap-1.5">
          {[32, 46, 40, 58, 52, 71, 66, 84, 96].map((h, i) => (
            <div
              key={i}
              style={{ height: `${h}%` }}
              className="flex-1 rounded-t-md bg-gradient-to-t from-indigo-500/45 via-fuchsia-500/75 to-pcs-accent"
            />
          ))}
        </div>
      </div>
    );
  };

  return (
    <main ref={rootRef} className="overflow-x-clip bg-pcs-canvas font-sans text-pcs-ink antialiased">
      {/* =================================================================
          1. HERO — Full-Bleed Artwork + Interactive Liquid Water Ripple
          ================================================================= */}
      <section
        ref={heroRef}
        className="relative flex min-h-[600px] items-center overflow-hidden border-b border-pcs-navy/10 bg-[#eef4ff] sm:min-h-[660px] lg:min-h-[710px]"
      >
        {/* Static fallback image behind WebGL water canvas */}
        <img
          src={heroBg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[76%_center] lg:object-right"
        />

        {/* Interactive WebGL Water Ripple Layer (hover + click) */}
        <WaterRippleHero src={heroBg} containerRef={heroRef} />

        {/* Subtle legibility gradient for mobile/tablet & far-left text */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/95 via-white/90 to-white/75 sm:to-white/40 lg:from-white/70 lg:via-white/30 lg:to-transparent"
          aria-hidden="true"
        />

        {/* Feathered blue atmospheric veil over the baked-in right laptop so the live 3D laptop stands out cleanly */}
        <div
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[56%] backdrop-blur-[8px] lg:block"
          style={{
            background:
              "radial-gradient(62% 72% at 62% 52%, rgba(2, 46, 138, 0.88) 0%, rgba(11, 78, 186, 0.56) 46%, rgba(14, 92, 206, 0.14) 74%, transparent 100%)",
            maskImage:
              "radial-gradient(68% 78% at 64% 52%, #000 32%, rgba(0,0,0,0.7) 58%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(68% 78% at 64% 52%, #000 32%, rgba(0,0,0,0.7) 58%, transparent 100%)",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-16 pt-28 sm:px-8 sm:pt-32 lg:px-14 lg:pb-20 lg:pt-32 xl:px-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.94fr_1.06fr] lg:gap-8">
            {/* LEFT: Hero Copy & Actions */}
            <div className="max-w-[510px] xl:max-w-[540px]">
              {/* Eyebrow pill */}
              <div className="inline-flex items-center gap-2 rounded-full bg-[#e3edff]/95 px-4 py-1.5 text-[12px] font-semibold tracking-[0.02em] text-[#1447e6] shadow-sm ring-1 ring-[#1447e6]/10 backdrop-blur-sm sm:text-[13px]">
                Innovate <span className="opacity-50">•</span> Develop{" "}
                <span className="opacity-50">•</span> Grow
              </div>

              {/* Headline */}
              <h1 className="mt-5 text-[2.2rem] font-bold leading-[1.09] tracking-[-0.03em] text-[#0b1736] sm:text-[2.9rem] lg:text-[3.05rem] xl:text-[3.35rem]">
                Building Digital
                <br />
                Solutions That
                <br />
                Drive Your Business{" "}
                <span className="text-[#1d5eff]">Forward.</span>
              </h1>

              {/* Subtitle */}
              <p className="mt-5 max-w-[440px] text-[15px] leading-[1.65] text-[#243252] sm:text-[16.5px]">
                We transform ideas into powerful digital experiences through
                innovative software, web development and technology solutions.
              </p>

              {/* Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
                <button
                  onClick={() => navigate("/servicespage")}
                  className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#061848] px-7 py-3.5 text-[14.5px] font-semibold text-white shadow-lg shadow-[#061848]/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0a2468] hover:shadow-xl hover:shadow-[#061848]/30 sm:text-[15px]"
                >
                  Explore Our Services
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </button>

                <button
                  onClick={() => setVideoModalOpen(true)}
                  className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-[#0b1736]/20 bg-white/85 px-6 py-3.5 text-[14.5px] font-semibold text-[#0b1736] shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1d5eff]/50 hover:bg-white hover:text-[#1d5eff] hover:shadow-md sm:text-[15px]"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#061848] text-white transition-colors duration-300 group-hover:bg-[#1d5eff]">
                    <Play size={11} className="ml-0.5 fill-current" />
                  </span>
                  Watch Video
                </button>
              </div>
            </div>

            {/* RIGHT: Interactive 3D Coding Laptop Showcase */}
            <div className="w-full">
              <HeroCodeLaptop3D containerRef={heroRef} />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Showreel Video Modal */}
      {videoModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="PCS Software Solutions showcase video"
          onClick={() => setVideoModalOpen(false)}
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-[#06071b]/80 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-[#06071b] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 text-white">
              <span className="text-sm font-semibold">
                PCS Software Solutions — Showreel
              </span>
              <button
                onClick={() => setVideoModalOpen(false)}
                aria-label="Close video"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <X size={16} />
              </button>
            </div>
            <video
              className="aspect-video w-full bg-black object-cover"
              controls
              autoPlay
              playsInline
            >
              <source src="/videos/PCS-Headertheme.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      )}

      {/* =================================================================
          2. KINETIC MARQUEE (Deep Teal & Glowing Cyan Ribbon)
          ================================================================= */}
      <div
        className="pcs-pause-hover relative overflow-hidden border-y border-[#00e5ff]/25 py-3.5 text-white shadow-[0_8px_28px_-12px_rgba(0,180,216,0.45)]"
        style={{
          background:
            "radial-gradient(ellipse 38% 180% at 0% 50%, rgba(0, 212, 232, 0.55) 0%, rgba(5, 62, 92, 0.15) 55%, transparent 100%), radial-gradient(ellipse 38% 180% at 100% 50%, rgba(0, 212, 232, 0.55) 0%, rgba(5, 62, 92, 0.15) 55%, transparent 100%), linear-gradient(90deg, #065a78 0%, #053852 18%, #042133 50%, #053852 82%, #065a78 100%)",
        }}
        aria-hidden="true"
      >
        {/* Subtle luminous cyan sheen streaks matching reference edges */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-44 bg-gradient-to-r from-[#00e5ff]/25 via-[#00bcd4]/10 to-transparent"
          style={{ transform: "skewX(-24deg) translateX(-20px)" }}
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-44 bg-gradient-to-l from-[#00e5ff]/25 via-[#00bcd4]/10 to-transparent"
          style={{ transform: "skewX(24deg) translateX(20px)" }}
        />

        <div className="pcs-marquee-mask relative z-10 overflow-hidden">
          <div className="animate-marquee flex w-max items-center">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-8 pr-8 sm:gap-10 sm:pr-10">
                {MARQUEE_ITEMS.map((item) => (
                  <span
                    key={`${dup}-${item}`}
                    className="inline-flex items-center gap-8 whitespace-nowrap text-[14px] font-medium tracking-[0.015em] text-white/95 sm:gap-10 sm:text-[15px]"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#00f0ff] shadow-[0_0_10px_#00f0ff,0_0_4px_#00e5ff]" />
                    {item}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* =================================================================
          3. ABOUT US — Split Editorial Left + 3D Glass Studio Graphic Right
          ================================================================= */}
      <section
        className="relative overflow-hidden pb-14 pt-6 lg:pb-20 lg:pt-8"
        style={{
          background:
            "radial-gradient(50% 60% at 10% 10%, rgba(214, 236, 255, 0.52) 0%, rgba(255,255,255,0) 70%), radial-gradient(45% 55% at 92% 18%, rgba(207, 246, 252, 0.45) 0%, rgba(255,255,255,0) 72%), #fbfdff",
        }}
      >
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
            {/* LEFT: Content matching Image 1 */}
            <div className="pcs-reveal flex flex-col items-start">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#bfdbfe] bg-gradient-to-r from-[#eaf2ff] via-[#e8f7ff] to-[#e0fbff] px-4 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#0b357a] shadow-sm">
                <Sparkles size={13} className="text-[#0284c7]" />
                About Us
              </span>

              <h2 className="mt-6 text-[2.25rem] font-bold leading-[1.12] tracking-[-0.032em] text-[#07163b] sm:text-[2.95rem] lg:text-[3.35rem]">
                We are{" "}
                <span className="bg-gradient-to-r from-[#062a78] via-[#1d5eff] to-[#00b4d8] bg-clip-text font-serif font-semibold italic pr-1 text-transparent">
                  passionate creatives
                </span>{" "}
                &amp; tech experts delivering{" "}
                <span className="bg-gradient-to-r from-[#062a78] via-[#1d5eff] to-[#00b4d8] bg-clip-text font-serif font-semibold italic pr-1 text-transparent">
                  results.
                </span>
              </h2>

              <p className="mt-5 max-w-[520px] text-[15.5px] leading-[1.7] text-[#3a405a] sm:text-[17px]">
                With experience in Web Development, Digital Marketing, and UI/UX
                Design, we craft bespoke digital solutions that help brands
                stand out in a crowded digital space.
              </p>

              {/* Service capability pills */}
              <div className="mt-6 flex flex-wrap gap-2.5">
                {[
                  "Web Development",
                  "Digital Marketing",
                  "UI/UX Design",
                  "Brand Strategy",
                  "Cloud Solutions",
                ].map((pill) => (
                  <span
                    key={pill}
                    className="rounded-full border border-[#d6dcf0] bg-white/90 px-4 py-1.5 text-[13px] font-medium text-[#2c3456] shadow-sm"
                  >
                    {pill}
                  </span>
                ))}
              </div>

              {/* Action buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <button
                  onClick={() => navigate("/contact")}
                  className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#0e1b5c] to-[#1e3a8a] px-7 py-3.5 text-[14.5px] font-semibold text-white shadow-lg shadow-[#0e1b5c]/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#0e1b5c]/35 sm:text-[15px]"
                >
                  Let&apos;s Discuss
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </button>

                <button
                  onClick={() => navigate("/aboutbanner")}
                  className="group inline-flex items-center gap-2 border-b-2 border-[#0e1b5c]/75 pb-1 text-[14.5px] font-semibold text-[#0e1b5c] transition-colors duration-200 hover:border-[#0096c7] hover:text-[#1d5eff] sm:text-[15px]"
                >
                  Know More About Us
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </button>
              </div>
            </div>

            {/* RIGHT: New Bright Glass Illustration + Interactive 3D Tilt & Orbit Animation */}
            <div className="pcs-reveal relative flex items-center justify-center py-4 lg:justify-end">
              <div
                onMouseMove={handleAboutMove}
                onMouseLeave={handleAboutLeave}
                className="group relative flex w-full max-w-[620px] items-center justify-center"
                style={{ perspective: "1200px" }}
              >
                {/* Soft breathing blue-cyan aura behind image */}
                <div
                  className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-[#00d4e8]/20 via-[#1d5eff]/14 to-[#062a78]/12 blur-3xl transition-transform duration-700 group-hover:scale-110"
                  aria-hidden="true"
                />

                {/* Outer slow counter-rotating orbit dots ring */}
                <div
                  className="animate-orbit-reverse pointer-events-none absolute h-[86%] w-[78%] rounded-full border border-dashed border-sky-300/65"
                  aria-hidden="true"
                >
                  <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#00d4e8] to-[#1d5eff] shadow-[0_0_12px_rgba(0,212,232,0.75)]" />
                  <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#0a2f8a] to-[#00b4d8] shadow-[0_0_12px_rgba(29,94,255,0.65)]" />
                </div>

                {/* Inner slow rotating gradient halo arc */}
                <div
                  className="animate-orbit-spin pointer-events-none absolute h-[74%] w-[66%] rounded-full p-[1.5px] opacity-75"
                  style={{
                    background:
                      "conic-gradient(from 0deg, rgba(0,212,232,0.65), rgba(29,94,255,0.5), rgba(6,42,120,0.35), transparent 65%, rgba(0,212,232,0.65))",
                    WebkitMask:
                      "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                    WebkitMaskComposite: "xor",
                    maskComposite: "exclude",
                  }}
                  aria-hidden="true"
                />

                {/* Interactive 3D tilt + gentle float container */}
                <div
                  className={`${aboutTilt.hovering ? "" : "animate-float-slow"} relative z-10 w-full rounded-[32px] transition-transform duration-300 ease-out`}
                  style={{
                    transform: `rotateX(${aboutTilt.rx}deg) rotateY(${aboutTilt.ry}deg) scale3d(${aboutTilt.hovering ? 1.03 : 1}, ${aboutTilt.hovering ? 1.03 : 1}, 1)`,
                    transformStyle: "preserve-3d",
                  }}
                >
                  <img
                    src={aboutStudio3d}
                    alt="PCS team collaboration — Innovation Driven, Built for Growth, Design Excellence, 6+ Years, 20+ Projects, 100% Impact"
                    className="relative z-10 w-full select-none object-contain drop-shadow-[0_20px_42px_rgba(30,27,75,0.12)]"
                    style={{
                      maskImage:
                        "radial-gradient(ellipse 88% 88% at 50% 50%, #000 72%, transparent 100%)",
                      WebkitMaskImage:
                        "radial-gradient(ellipse 88% 88% at 50% 50%, #000 72%, transparent 100%)",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          4. CAPABILITIES — Kinetic Expanding Horizontal Accordion Showcase
          ================================================================= */}
      <section
        className="relative overflow-hidden border-y border-[#1d5eff]/10 py-20 lg:py-24"
        style={{
          background:
            "radial-gradient(50% 55% at 88% 12%, rgba(0, 212, 232, 0.1) 0%, transparent 70%), radial-gradient(45% 50% at 8% 88%, rgba(29, 94, 255, 0.08) 0%, transparent 70%), #f6f9ff",
        }}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          {/* Header Row */}
          <div className="pcs-reveal mb-10 flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#1d5eff]/20 bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.09em] text-[#1447e6] shadow-sm">
                <Sparkles size={12} className="text-[#00b4d8]" />
                What We Craft
              </span>
              <h2 className="mt-4 text-3xl font-bold leading-[1.08] tracking-[-0.035em] text-[#07163b] sm:text-5xl">
                From idea to{" "}
                <span className="bg-gradient-to-r from-[#1d5eff] via-[#0096c7] to-[#00c2d1] bg-clip-text font-serif font-semibold italic pr-1 text-transparent">
                  execution
                </span>
              </h2>
            </div>

            {/* Minimal Controls */}
            <div className="flex items-center gap-3">
              <span className="hidden text-xs font-medium text-[#546386] sm:inline">
                Hover or click a panel
              </span>
              <div className="flex items-center gap-2">
                <button
                  aria-label="Previous capability"
                  onClick={() =>
                    setActiveServiceIdx(
                      (p) => (p - 1 + SERVICES.length) % SERVICES.length
                    )
                  }
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#cdd9f0] bg-white text-[#07163b] shadow-sm transition-all hover:border-[#1d5eff] hover:bg-[#1d5eff] hover:text-white"
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  aria-label="Next capability"
                  onClick={() =>
                    setActiveServiceIdx((p) => (p + 1) % SERVICES.length)
                  }
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#cdd9f0] bg-white text-[#07163b] shadow-sm transition-all hover:border-[#1d5eff] hover:bg-[#1d5eff] hover:text-white"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Kinetic Expanding Panels */}
          <div className="pcs-reveal flex flex-col gap-3.5 lg:h-[465px] lg:flex-row">
            {SERVICES.map((srv, idx) => {
              const active = activeServiceIdx === idx;
              const themes = [
                {
                  activeBg: "linear-gradient(135deg, #061b4f 0%, #103ea8 60%, #1d5eff 100%)",
                  spineBg: "linear-gradient(180deg, #0a2a75 0%, #05163d 100%)",
                  scrimLeft:
                    "linear-gradient(92deg, rgba(4, 17, 52, 0.88) 0%, rgba(8, 30, 88, 0.56) 46%, rgba(16, 62, 168, 0.08) 78%)",
                  spineScrim:
                    "linear-gradient(180deg, rgba(6, 22, 64, 0.58) 0%, rgba(6, 22, 64, 0.48) 50%, rgba(4, 15, 44, 0.84) 100%)",
                  accent: "#7dd3fc",
                  btnText: "#061848",
                  chip: "WEB SYSTEMS",
                  shortTitle: "Web Engineering",
                  img: srvWebImg,
                  Icon: Code2,
                },
                {
                  activeBg: "linear-gradient(135deg, #031126 0%, #08234a 58%, #0e3e72 100%)",
                  spineBg: "linear-gradient(180deg, #09264f 0%, #030f22 100%)",
                  scrimLeft:
                    "linear-gradient(92deg, rgba(3, 15, 36, 0.9) 0%, rgba(6, 28, 60, 0.58) 46%, rgba(10, 46, 88, 0.08) 78%)",
                  spineScrim:
                    "linear-gradient(180deg, rgba(4, 18, 42, 0.6) 0%, rgba(4, 18, 42, 0.48) 50%, rgba(3, 12, 28, 0.86) 100%)",
                  accent: "#67e8f9",
                  btnText: "#041630",
                  chip: "MOBILE APPS",
                  shortTitle: "App Development",
                  img: srvAppImg,
                  Icon: Smartphone,
                },
                {
                  activeBg: "linear-gradient(135deg, #0b1a36 0%, #162e59 58%, #264880 100%)",
                  spineBg: "linear-gradient(180deg, #162f5c 0%, #08152b 100%)",
                  scrimLeft:
                    "linear-gradient(92deg, rgba(9, 22, 48, 0.9) 0%, rgba(16, 36, 74, 0.58) 46%, rgba(28, 56, 108, 0.1) 78%)",
                  spineScrim:
                    "linear-gradient(180deg, rgba(10, 24, 52, 0.6) 0%, rgba(10, 24, 52, 0.48) 50%, rgba(6, 16, 36, 0.86) 100%)",
                  accent: "#bfdbfe",
                  btnText: "#0b1a36",
                  chip: "BRAND SYSTEMS",
                  shortTitle: "Brand & Identity",
                  img: srvBrandImg,
                  Icon: Palette,
                },
                {
                  activeBg: "linear-gradient(135deg, #042133 0%, #063854 58%, #0a587a 100%)",
                  spineBg: "linear-gradient(180deg, #063650 0%, #031926 100%)",
                  scrimLeft:
                    "linear-gradient(92deg, rgba(4, 28, 44, 0.9) 0%, rgba(6, 44, 68, 0.56) 46%, rgba(10, 74, 104, 0.08) 78%)",
                  spineScrim:
                    "linear-gradient(180deg, rgba(4, 30, 48, 0.58) 0%, rgba(4, 30, 48, 0.46) 50%, rgba(3, 18, 28, 0.84) 100%)",
                  accent: "#5ce1e6",
                  btnText: "#042538",
                  chip: "GROWTH ENGINE",
                  shortTitle: "Digital Growth",
                  img: srvMarketingImg,
                  Icon: TrendingUp,
                },
              ];
              const th = themes[idx];
              const Icon = th.Icon;

              return (
                <div
                  key={srv.id}
                  onMouseEnter={() => setActiveServiceIdx(idx)}
                  onClick={() => setActiveServiceIdx(idx)}
                  style={{
                    background: active ? th.activeBg : th.spineBg,
                    transition:
                      "flex 0.65s cubic-bezier(0.22, 1, 0.36, 1), transform 0.4s ease, box-shadow 0.4s ease",
                  }}
                  className={`group relative cursor-pointer overflow-hidden rounded-[28px] border text-white ${
                    active
                      ? "border-cyan-200/30 shadow-[0_28px_60px_-24px_rgba(6,24,72,0.48)] lg:flex-[3.4]"
                      : "border-white/15 opacity-95 hover:opacity-100 lg:flex-[0.62]"
                  }`}
                >
                  {/* Active card reveals full true-color artwork; collapsed spines stay sleek navy-blue duotone */}
                  <img
                    src={th.img}
                    alt={active ? srv.title : ""}
                    aria-hidden={!active}
                    className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
                      active
                        ? "mix-blend-normal object-right opacity-100 brightness-[1.04] contrast-[1.04] saturate-[1.12] group-hover:scale-105"
                        : "mix-blend-luminosity object-[72%_center] opacity-55 brightness-100 contrast-[1.08] group-hover:scale-110 group-hover:opacity-75"
                    }`}
                  />

                  {/* Color-matched translucent scrim keeping each card crisp & cohesive */}
                  {active ? (
                    <>
                      <div
                        className="pointer-events-none absolute inset-0"
                        style={{ background: th.scrimLeft }}
                      />
                      <div
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(180deg, rgba(2, 10, 28, 0.14) 0%, rgba(2, 10, 28, 0) 40%, rgba(2, 10, 28, 0.42) 100%)",
                        }}
                      />
                    </>
                  ) : (
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{ background: th.spineScrim }}
                    />
                  )}

                  {/* COLLAPSED SPINE STATE (Desktop) */}
                  <div
                    className={`relative z-10 flex items-center justify-between p-5 lg:h-full lg:flex-col lg:items-center lg:py-7 ${
                      active ? "hidden" : "flex"
                    }`}
                  >
                    <div className="flex items-center gap-3 lg:flex-col lg:gap-4">
                      <span
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 bg-[#04132e]/45 shadow-lg backdrop-blur-md"
                        style={{ color: th.accent }}
                      >
                        <Icon size={18} />
                      </span>
                      <span className="text-sm font-bold text-white drop-shadow lg:hidden">
                        {srv.title}
                      </span>
                    </div>

                    <span className="hidden whitespace-nowrap text-xs font-bold uppercase tracking-[0.2em] text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)] lg:block lg:[writing-mode:vertical-rl] lg:rotate-180">
                      {th.shortTitle}
                    </span>

                    <span
                      className="text-lg font-bold tabular-nums drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)] lg:text-2xl"
                      style={{ color: th.accent }}
                    >
                      {srv.num}
                    </span>
                  </div>

                  {/* EXPANDED ACTIVE PANEL */}
                  <div
                    className={`relative z-10 h-full p-7 sm:p-8 lg:p-10 ${
                      active ? "flex flex-col justify-between" : "hidden"
                    }`}
                  >
                    {/* Top Row */}
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/25 bg-white/15 shadow-lg backdrop-blur-md"
                          style={{ color: th.accent }}
                        >
                          <Icon size={20} />
                        </span>
                        <span
                          className="rounded-full border border-white/25 bg-[#04152e]/50 px-3.5 py-1 text-[10.5px] font-bold tracking-[0.12em] backdrop-blur-md"
                          style={{ color: th.accent }}
                        >
                          {srv.num} · {th.chip}
                        </span>
                      </div>

                      <span className="font-serif text-5xl font-semibold italic leading-none text-white/30 drop-shadow-[0_4px_16px_rgba(0,0,0,0.45)] sm:text-6xl">
                        {srv.num}
                      </span>
                    </div>

                    {/* Left Editorial Content over Open Full-Bleed Artwork */}
                    <div className="animate-fade-swap my-6 max-w-[460px]">
                      <h3 className="text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.45)] sm:text-[38px]">
                        {srv.title}
                      </h3>
                      <p className="mt-3.5 text-[15px] leading-relaxed text-white/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] sm:text-[16px]">
                        {srv.short}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {srv.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/25 bg-[#04152e]/45 px-3.5 py-1 text-[11.5px] font-semibold text-white shadow-sm backdrop-blur-md"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Action Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/20 pt-5">
                      <span className="text-xs font-medium text-white/90 drop-shadow">
                        {srv.outcome}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(srv.route);
                        }}
                        style={{ color: th.btnText }}
                        className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-[13.5px] font-bold shadow-[0_12px_28px_-8px_rgba(0,0,0,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/95"
                      >
                        Explore {srv.title.split(" ")[0]}
                        <ArrowUpRight size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sleek Progress Dots Bar */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {SERVICES.map((srv, idx) => {
              const active = activeServiceIdx === idx;
              return (
                <button
                  key={srv.id}
                  onClick={() => setActiveServiceIdx(idx)}
                  aria-label={`Select ${srv.title}`}
                  className={`flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-300 ${
                    active
                      ? "bg-[#061848] text-white shadow-md"
                      : "bg-white text-[#435275] ring-1 ring-[#d6e2f5] hover:text-[#1447e6]"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      active ? "bg-[#00f0ff]" : "bg-[#9ab0d9]"
                    }`}
                  />
                  {srv.num} · {srv.title.split(" ")[0]}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================
          5. FLAGSHIP PRODUCTS LAB (Deep Ocean-Navy & Cyan Console)
          ================================================================= */}
      <section
        id="products-lab"
        className="relative overflow-hidden py-20 text-white lg:py-24"
        style={{
          background:
            "radial-gradient(50% 60% at 88% 12%, rgba(0, 212, 232, 0.18) 0%, transparent 70%), radial-gradient(45% 55% at 10% 90%, rgba(29, 94, 255, 0.22) 0%, transparent 72%), linear-gradient(180deg, #031229 0%, #051c3b 55%, #031229 100%)",
        }}
      >
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="pcs-reveal mb-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.09em] text-[#00f0ff]">
                <span className="h-2 w-2 rounded-full bg-[#00f0ff] shadow-[0_0_8px_#00f0ff]" />
                PCS Product Lab
              </span>
              <h2 className="mt-4 text-3xl font-bold leading-[1.08] tracking-[-0.035em] sm:text-5xl">
                Flagship software.{" "}
                <span className="bg-gradient-to-r from-[#ffffff] via-[#7ce8ff] to-[#00d4e8] bg-clip-text font-serif font-semibold italic pr-1 text-transparent">
                  Try it live.
                </span>
              </h2>
            </div>
            <button
              onClick={() => navigate("/products")}
              className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-white/[0.06] px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00e5ff] hover:bg-white/10"
            >
              View All Products <ArrowUpRight size={16} />
            </button>
          </div>

          {/* Product Selector Pills */}
          <div
            role="tablist"
            aria-label="PCS flagship products"
            className="pcs-reveal mb-8 flex flex-wrap gap-2.5"
          >
            {PRODUCTS.map((prod, idx) => {
              const active = activeProductIdx === idx;
              return (
                <button
                  key={prod.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveProductIdx(idx)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-[13.5px] font-medium transition-all duration-200 ${
                    active
                      ? "border-[#00e5ff] bg-gradient-to-r from-[#1d5eff] to-[#00b4d8] font-semibold text-white shadow-[0_10px_28px_-8px_rgba(0,212,232,0.55)]"
                      : "border-white/15 bg-white/[0.05] text-cyan-50/80 hover:border-cyan-300/40 hover:text-white"
                  }`}
                >
                  {prod.label}
                  {prod.hasLiveDemo && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                        active
                          ? "bg-white text-[#042138]"
                          : "bg-[#00e5ff]/15 text-[#00f0ff]"
                      }`}
                    >
                      Live
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Ocean Glass Console */}
          <div className="pcs-reveal rounded-[30px] border border-cyan-300/20 bg-white/[0.04] p-5 backdrop-blur-xl sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-[0.88fr_1.12fr]">
              {/* Left Product Details */}
              <div key={activeProduct.id} className="animate-fade-swap">
                <div className="text-xs font-bold uppercase tracking-[0.1em] text-[#00e5ff]">
                  {activeProduct.kicker}
                </div>
                <h3 className="mt-2.5 text-2xl font-bold tracking-tight sm:text-[34px] sm:leading-tight">
                  {activeProduct.title}
                </h3>
                <p className="mt-3.5 text-[15px] leading-relaxed text-blue-100/80">
                  {activeProduct.desc}
                </p>

                <ul className="mt-6 space-y-3">
                  {activeProduct.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-[14px] text-cyan-50/90"
                    >
                      <CheckCircle2
                        size={17}
                        className="mt-0.5 shrink-0 text-[#00e5ff]"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  {activeProduct.hasLiveDemo ? (
                    <button
                      onClick={() => navigate(activeProduct.demoRoute)}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-[14.5px] font-bold text-[#04142e] shadow-lg shadow-cyan-400/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-cyan-50"
                    >
                      <Play size={14} fill="currentColor" />
                      Launch Live Demo
                    </button>
                  ) : (
                    <button
                      onClick={() => navigate(activeProduct.detailsRoute)}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-[14.5px] font-bold text-[#04142e] transition-all duration-200 hover:-translate-y-0.5 hover:bg-cyan-50"
                    >
                      Explore Product <ArrowUpRight size={16} />
                    </button>
                  )}

                  <button
                    onClick={() => navigate(activeProduct.detailsRoute)}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-cyan-300/30 bg-white/[0.06] px-5 py-3.5 text-[14.5px] font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/10"
                  >
                    Full Specifications <ArrowRight size={15} />
                  </button>
                </div>
              </div>

              {/* Right Interactive Preview Window */}
              <div className="rounded-[22px] bg-gradient-to-br from-[#00e5ff]/40 via-white/10 to-[#1d5eff]/40 p-[1px] shadow-2xl">
                <div
                  key={`ui-${activeProduct.id}`}
                  className="animate-fade-swap overflow-hidden rounded-[21px] bg-[#04152e]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-white/[0.04] px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                      <span className="ml-2 text-xs font-medium text-cyan-100/75">
                        {activeProduct.windowTitle}
                      </span>
                    </div>

                    <div className="inline-flex rounded-full border border-cyan-300/20 bg-white/[0.06] p-0.5 text-[11px]">
                      {["today", "month"].map((rng) => (
                        <button
                          key={rng}
                          onClick={() => setStatsRange(rng)}
                          className={`rounded-full px-2.5 py-0.5 font-semibold capitalize transition-all ${
                            statsRange === rng
                              ? "bg-[#00e5ff] text-[#04152e]"
                              : "text-cyan-100/70 hover:text-white"
                          }`}
                        >
                          {rng === "today" ? "Today" : "Month"}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="p-5 sm:p-6">
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {activeStats.map((kpi, i) => (
                        <div
                          key={kpi.lbl}
                          className={`rounded-xl border border-white/10 bg-white/[0.04] p-3.5 ${
                            i === 2 ? "col-span-2 sm:col-span-1" : ""
                          }`}
                        >
                          <div className="text-[11px] text-cyan-100/60">{kpi.lbl}</div>
                          <div className="mt-1 text-lg font-bold tracking-tight text-white sm:text-[19px]">
                            {kpi.val}
                          </div>
                          <div className="mt-0.5 text-[11px] text-[#00f0ff]">
                            {kpi.delta}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 overflow-hidden rounded-xl border border-white/10">
                      <div className="grid grid-cols-[1.4fr_1fr_0.9fr] gap-2 bg-white/[0.05] px-3.5 py-2.5 text-[10.5px] font-semibold uppercase tracking-[0.06em] text-cyan-100/55">
                        <span>{activeProduct.columns[0]}</span>
                        <span>{activeProduct.columns[1]}</span>
                        <span className="text-right">{activeProduct.columns[2]}</span>
                      </div>
                      {activeProduct.rows.map((row) => (
                        <div
                          key={row.c1}
                          className="grid grid-cols-[1.4fr_1fr_0.9fr] items-center gap-2 border-t border-white/[0.06] px-3.5 py-3 text-[12px] sm:text-[12.5px]"
                        >
                          <span className="font-medium text-white">{row.c1}</span>
                          <span className="text-cyan-100/70">{row.c2}</span>
                          <span className="flex justify-end">
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold ${
                                row.tone === "pink"
                                  ? "border border-cyan-400/30 bg-cyan-400/15 text-cyan-200"
                                  : row.tone === "blue"
                                    ? "border border-blue-400/30 bg-blue-500/20 text-blue-200"
                                    : "border border-emerald-400/30 bg-emerald-400/15 text-emerald-300"
                              }`}
                            >
                              {row.tag}
                            </span>
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3">
                      <span className="whitespace-nowrap text-xs text-cyan-100/75">
                        {activeProduct.progressLbl}
                      </span>
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#1d5eff] via-[#00b4d8] to-[#00f0ff] transition-all duration-500"
                          style={{ width: `${activeProduct.progressPct}%` }}
                        />
                      </div>
                      <strong className="text-xs font-bold text-[#00f0ff]">
                        {activeProduct.progressPct}%
                      </strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          6. SELECTED WORK — Editorial Project Index & Interactive Browser Stage
          ================================================================= */}
      <section className="relative overflow-hidden bg-white py-20 lg:py-24">
        {/* Subtle ambient corner accents */}
        <div
          className="pointer-events-none absolute -right-32 top-1/4 h-[420px] w-[420px] rounded-full bg-[#00b4d8]/[0.07] blur-[90px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-24 bottom-0 h-[360px] w-[360px] rounded-full bg-[#1d5eff]/[0.05] blur-[90px]"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          {/* Header Row */}
          <div className="pcs-reveal mb-12 flex flex-col items-start justify-between gap-6 border-b border-[#e5ecf8] pb-8 lg:flex-row lg:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#1d5eff]/20 bg-[#f0f6ff] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.09em] text-[#1447e6]">
                  Selected Work
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5b6b8d]">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  0{WORKS.length} Live Launches
                </span>
              </div>
              <h2 className="mt-4 text-3xl font-bold leading-[1.08] tracking-[-0.035em] text-[#07163b] sm:text-5xl">
                Recent launches we’re{" "}
                <span className="bg-gradient-to-r from-[#1d5eff] to-[#00b4d8] bg-clip-text font-serif font-semibold italic pr-1 text-transparent">
                  proud of
                </span>
              </h2>
            </div>

            <button
              onClick={() => navigate("/works")}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#061848] px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_30px_-14px_rgba(6,24,72,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1d5eff]"
            >
              View Full Portfolio
              <ArrowUpRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </button>
          </div>

          {/* Interactive Split Showcase */}
          <div className="pcs-reveal grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            {/* LEFT: Editorial Interactive Project Directory */}
            <div className="order-2 lg:order-1">
              <div className="divide-y divide-[#e5ecf8] border-y border-[#e5ecf8]">
                {WORKS.map((work, idx) => {
                  const isActive = activeWorkIdx === idx;
                  const num = String(idx + 1).padStart(2, "0");
                  const categoryParts = work.category
                    .split("·")
                    .map((p) => p.trim());

                  return (
                    <div
                      key={work.id}
                      role="button"
                      tabIndex={0}
                      onMouseEnter={() => setActiveWorkIdx(idx)}
                      onClick={() => setActiveWorkIdx(idx)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveWorkIdx(idx);
                        }
                      }}
                      className={`group relative cursor-pointer px-4 py-5 outline-none transition-all duration-300 sm:px-5 ${
                        isActive
                          ? "bg-gradient-to-r from-[#f0f6ff] via-[#f7fbff] to-transparent"
                          : "hover:bg-[#f8faff]/70"
                      }`}
                    >
                      {/* Animated Left Accent Rail */}
                      <span
                        className={`absolute bottom-0 left-0 top-0 w-[3.5px] rounded-full bg-gradient-to-b from-[#1d5eff] to-[#00b4d8] transition-all duration-300 ${
                          isActive
                            ? "opacity-100 scale-y-100"
                            : "opacity-0 scale-y-50"
                        }`}
                        aria-hidden="true"
                      />

                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-baseline gap-4 sm:gap-5">
                          <span
                            className={`font-serif text-lg font-semibold italic tabular-nums transition-colors duration-300 sm:text-xl ${
                              isActive ? "text-[#1d5eff]" : "text-[#94a3c4]"
                            }`}
                          >
                            {num}
                          </span>
                          <div>
                            <h3
                              className={`text-xl font-bold tracking-[-0.025em] transition-all duration-300 sm:text-[26px] ${
                                isActive
                                  ? "translate-x-0.5 text-[#07163b]"
                                  : "text-[#3b4b6e] group-hover:text-[#07163b]"
                              }`}
                            >
                              {work.title}
                            </h3>
                            <div className="mt-1 flex flex-wrap items-center gap-1.5">
                              {categoryParts.map((part, pIdx) => (
                                <React.Fragment key={part}>
                                  {pIdx > 0 && (
                                    <span className="h-1 w-1 rounded-full bg-[#b6c5e1]" />
                                  )}
                                  <span
                                    className={`text-[11px] font-bold uppercase tracking-[0.08em] transition-colors ${
                                      isActive
                                        ? "text-[#0077b6]"
                                        : "text-[#7a89a8]"
                                    }`}
                                  >
                                    {part}
                                  </span>
                                </React.Fragment>
                              ))}
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            openExternal(work.url);
                          }}
                          aria-label={`Visit ${work.title}`}
                          className={`mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                            isActive
                              ? "border-[#1d5eff] bg-[#1d5eff] text-white shadow-[0_10px_22px_-8px_rgba(29,94,255,0.6)]"
                              : "border-[#dce6f7] bg-white text-[#526283] group-hover:border-[#1d5eff]/40 group-hover:text-[#1d5eff]"
                          }`}
                        >
                          <ArrowUpRight
                            size={16}
                            className={`transition-transform duration-300 ${
                              isActive
                                ? "translate-x-0.5 -translate-y-0.5"
                                : ""
                            }`}
                          />
                        </button>
                      </div>

                      {/* Smooth Expandable Details */}
                      <div
                        className={`grid transition-all duration-300 ease-out ${
                          isActive
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="pl-9 pt-3.5 sm:pl-11">
                            <p className="max-w-lg text-[14px] leading-relaxed text-[#435275]">
                              {work.desc}
                            </p>
                            <div className="mt-4 flex flex-wrap items-center gap-3">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  openExternal(work.url);
                                }}
                                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1447e6] transition-colors hover:text-[#061848]"
                              >
                                Visit Live Site <ArrowUpRight size={14} />
                              </button>
                              <span className="h-3 w-px bg-[#d6e2f5]" />
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10.5px] font-semibold text-emerald-700 ring-1 ring-emerald-200/80">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                {work.year} Production
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Compact Thumbnail Switcher Strip */}
              <div className="mt-6 grid grid-cols-4 gap-2.5 sm:gap-3">
                {WORKS.map((work, idx) => {
                  const isActive = activeWorkIdx === idx;
                  return (
                    <button
                      key={work.id}
                      type="button"
                      onClick={() => setActiveWorkIdx(idx)}
                      aria-label={`Preview ${work.title}`}
                      className={`group relative overflow-hidden rounded-xl border-2 transition-all duration-300 ${
                        isActive
                          ? "border-[#1d5eff] shadow-[0_10px_24px_-10px_rgba(29,94,255,0.5)]"
                          : "border-transparent opacity-60 ring-1 ring-[#dce6f7] hover:opacity-100"
                      }`}
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                        <img
                          src={work.image}
                          alt={work.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <span
                        className={`absolute bottom-1.5 left-1.5 rounded-md px-1.5 py-0.5 text-[10px] font-bold leading-none backdrop-blur-sm ${
                          isActive
                            ? "bg-[#1d5eff] text-white"
                            : "bg-[#061848]/70 text-white"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* RIGHT: Elevated Browser Mockup Showcase Stage */}
            <div className="order-1 lg:order-2">
              <div className="relative rounded-[28px] border border-[#dce6f7] bg-white p-2.5 shadow-[0_32px_70px_-28px_rgba(6,24,72,0.22)] sm:p-3">
                {/* Browser Frame Chrome */}
                <div className="mb-2.5 flex items-center justify-between gap-3 rounded-2xl border border-[#e6edf8] bg-[#f4f7fc] px-3.5 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                  </div>

                  <button
                    type="button"
                    onClick={() => openExternal(activeWork.url)}
                    className="flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-full border border-[#dce6f7] bg-white px-3.5 py-1 text-[11.5px] font-medium text-[#435275] transition-colors hover:border-[#1d5eff]/40 hover:text-[#1447e6] sm:max-w-[260px]"
                  >
                    <Globe size={12} className="shrink-0 text-[#0077b6]" />
                    <span className="truncate">{activeWorkDomain}</span>
                  </button>

                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700 ring-1 ring-emerald-200">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                    Live
                  </span>
                </div>

                {/* Live Preview Image Viewport */}
                <div
                  onClick={() => openExternal(activeWork.url)}
                  className="group relative aspect-[16/10.5] cursor-pointer overflow-hidden rounded-[20px] bg-slate-100"
                >
                  <img
                    key={activeWork.id}
                    src={activeWork.image}
                    alt={activeWork.title}
                    className="animate-fade-swap h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />

                  {/* Subtle hover overlay CTA */}
                  <div className="pointer-events-none absolute inset-0 flex items-end justify-between bg-gradient-to-t from-[#04152e]/60 via-transparent to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-[0.1em] text-[#7ce8ff]">
                        Open Live Website
                      </span>
                      <span className="text-lg font-bold text-white">
                        {activeWork.title}
                      </span>
                    </div>
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#061848] shadow-lg">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </div>

                {/* Bottom Interactive Stage Control Bar */}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 px-2 pb-1">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold tabular-nums text-[#07163b]">
                      0{activeWorkIdx + 1}
                      <span className="font-normal text-[#94a3c4]">
                        {" "}
                        / 0{WORKS.length}
                      </span>
                    </span>
                    <div className="h-1.5 w-24 overflow-hidden rounded-full bg-[#e6edf8] sm:w-28">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#1d5eff] to-[#00b4d8] transition-all duration-500"
                        style={{
                          width: `${((activeWorkIdx + 1) / WORKS.length) * 100}%`,
                        }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveWorkIdx(
                          (prev) => (prev - 1 + WORKS.length) % WORKS.length
                        )
                      }
                      aria-label="Previous launch"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#dce6f7] bg-white text-[#07163b] transition-all hover:border-[#1d5eff] hover:bg-[#f0f6ff] hover:text-[#1447e6]"
                    >
                      <ArrowLeft size={15} />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveWorkIdx((prev) => (prev + 1) % WORKS.length)
                      }
                      aria-label="Next launch"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#dce6f7] bg-white text-[#07163b] transition-all hover:border-[#1d5eff] hover:bg-[#f0f6ff] hover:text-[#1447e6]"
                    >
                      <ArrowRight size={15} />
                    </button>
                    <button
                      type="button"
                      onClick={() => openExternal(activeWork.url)}
                      className="ml-1 inline-flex items-center gap-1.5 rounded-full bg-[#061848] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1d5eff]"
                    >
                      Visit Site <ArrowUpRight size={13} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          7. DELIVERY BLUEPRINT — Clean Blue & Cyan Connected Timeline
          ================================================================= */}
      <section className="border-y border-[#1d5eff]/10 bg-[#f4f8ff] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="pcs-reveal mb-12 flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#1d5eff]/20 bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.09em] text-[#1447e6] shadow-sm">
                How We Work
              </span>
              <h2 className="mt-4 text-3xl font-bold leading-[1.08] tracking-[-0.035em] text-[#07163b] sm:text-5xl">
                Built for calm,{" "}
                <span className="bg-gradient-to-r from-[#1d5eff] to-[#00b4d8] bg-clip-text font-serif font-semibold italic pr-1 text-transparent">
                  predictable
                </span>{" "}
                delivery
              </h2>
            </div>
            <p className="max-w-md text-[15.5px] leading-relaxed text-[#435275]">
              Clear milestones, direct engineer communication, and measurable
              progress at every stage from kickoff to launch.
            </p>
          </div>

          <div className="pcs-reveal relative">
            <div
              className="pointer-events-none absolute left-10 right-10 top-11 hidden h-[2px] bg-gradient-to-r from-[#1d5eff]/25 via-[#00d4e8]/60 to-[#1d5eff]/25 lg:block"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((step, idx) => {
                const active = activeStepIdx === idx;
                return (
                  <div
                    key={step.num}
                    onMouseEnter={() => setActiveStepIdx(idx)}
                    onClick={() => setActiveStepIdx(idx)}
                    className={`relative z-10 flex cursor-pointer flex-col rounded-[26px] border p-6 transition-all duration-300 ${
                      active
                        ? "-translate-y-1.5 border-[#1d5eff]/40 bg-gradient-to-br from-[#061848] to-[#0b3b75] text-white shadow-[0_22px_48px_-20px_rgba(6,24,72,0.42)]"
                        : "border-[#dce6f7] bg-white text-[#07163b] hover:-translate-y-1 hover:border-[#1d5eff]/35 hover:shadow-card"
                    }`}
                  >
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl text-[13px] font-bold transition-all duration-300 ${
                        active
                          ? "bg-[#00e5ff] text-[#04152e] shadow-[0_0_20px_rgba(0,229,255,0.45)]"
                          : "bg-[#eaf2ff] text-[#1447e6]"
                      }`}
                    >
                      {step.num}
                    </span>
                    <h3 className="mt-5 text-[20px] font-bold tracking-tight">
                      {step.title}
                    </h3>
                    <p
                      className={`mt-2.5 text-[14px] leading-relaxed ${
                        active ? "text-cyan-50/80" : "text-[#4f5f82]"
                      }`}
                    >
                      {step.desc}
                    </p>
                    <div
                      className={`mt-auto border-t border-dashed pt-4 text-xs font-semibold ${
                        active
                          ? "mt-6 border-cyan-300/25 text-[#00f0ff]"
                          : "mt-6 border-[#dce6f7] text-[#1447e6]"
                      }`}
                    >
                      Deliverable · {step.deliverable}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          8. CLIENT VOICES — Trust Anchor + Layered Partner Quote Deck
          ================================================================= */}
      <section className="relative overflow-hidden bg-white py-20 lg:py-24">
        {/* Soft editorial dot texture in top-right corner */}
        <div
          className="pointer-events-none absolute right-0 top-0 h-[420px] w-[520px] opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(rgba(29, 94, 255, 0.16) 1.2px, transparent 1.2px)",
            backgroundSize: "24px 24px",
            maskImage:
              "radial-gradient(ellipse 75% 75% at 80% 25%, #000 10%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 75% 75% at 80% 25%, #000 10%, transparent 75%)",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          {/* Asymmetric Magazine Layout */}
          <div className="pcs-reveal grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
            {/* LEFT: Editorial Heading + Signature Trust Scorecard + Controls */}
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#1d5eff]/20 bg-[#f0f6ff] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.09em] text-[#1447e6]">
                Client Voices
              </span>

              <h2 className="mt-4 text-3xl font-bold leading-[1.06] tracking-[-0.035em] text-[#07163b] sm:text-5xl">
                Trusted by{" "}
                <span className="bg-gradient-to-r from-[#1d5eff] to-[#00b4d8] bg-clip-text font-serif font-semibold italic pr-1 text-transparent">
                  real partners
                </span>
              </h2>

              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#4f5f82]">
                Direct feedback from founders, cultural leaders, and teams we’ve
                partnered with from concept to production launch.
              </p>

              {/* Signature Trust Score Card */}
              <div className="mt-8 inline-flex w-full max-w-sm items-center gap-5 rounded-[24px] border border-[#dce6f7] bg-gradient-to-br from-[#f6f9ff] via-white to-[#eefbff] p-5 shadow-[0_18px_40px_-24px_rgba(6,24,72,0.18)]">
                <div className="shrink-0 pr-5 border-r border-[#dce6f7]">
                  <div className="bg-gradient-to-br from-[#061848] to-[#1d5eff] bg-clip-text font-serif text-4xl font-bold leading-none text-transparent sm:text-[44px]">
                    5.0
                  </div>
                  <div className="mt-1.5 flex gap-0.5 text-amber-400">
                    {[0, 1, 2, 3, 4].map((s) => (
                      <Star key={s} size={13} fill="currentColor" />
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-[14px] font-bold text-[#07163b]">
                    10+ Happy Clients
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#546386]">
                    Verified 5-star reviews across web, mobility &amp; brand builds.
                  </p>
                  {/* Mini Partner Monogram Stack */}
                  <div className="mt-3 flex items-center">
                    <div className="flex -space-x-2">
                      {REVIEWS.map((rev, idx) => {
                        const isActive = reviewIdx === idx;
                        return (
                          <button
                            key={rev.brand}
                            type="button"
                            onClick={() => setReviewIdx(idx)}
                            aria-label={`Read review from ${rev.name}`}
                            className={`flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-bold text-white ring-2 transition-all duration-200 hover:-translate-y-0.5 ${
                              isActive
                                ? "z-10 scale-110 bg-gradient-to-br from-[#1d5eff] to-[#00b4d8] ring-white shadow-md"
                                : "bg-[#0a2359]/85 ring-white hover:bg-[#1d5eff]"
                            }`}
                          >
                            {rev.name.charAt(0)}
                          </button>
                        );
                      })}
                    </div>
                    <span className="ml-3 text-[11px] font-semibold text-[#1447e6]">
                      4 Featured
                    </span>
                  </div>
                </div>
              </div>

              {/* Navigation Arrows & Live Counter */}
              <div className="mt-7 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setReviewIdx(
                      (prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length
                    )
                  }
                  aria-label="Previous partner review"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#dce6f7] bg-white text-[#07163b] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1d5eff] hover:bg-[#f0f6ff] hover:text-[#1447e6]"
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setReviewIdx((prev) => (prev + 1) % REVIEWS.length)
                  }
                  aria-label="Next partner review"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-[#061848] text-white shadow-[0_12px_26px_-10px_rgba(6,24,72,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1d5eff]"
                >
                  <ArrowRight size={16} />
                </button>
                <div className="ml-2 flex items-center gap-2">
                  <span className="text-xs font-bold tabular-nums text-[#07163b]">
                    0{reviewIdx + 1}
                    <span className="font-normal text-[#94a3c4]">
                      {" "}
                      / 0{REVIEWS.length}
                    </span>
                  </span>
                  <div className="flex items-center gap-1.5">
                    {REVIEWS.map((rev, idx) => (
                      <button
                        key={rev.brand}
                        type="button"
                        onClick={() => setReviewIdx(idx)}
                        aria-label={`Select ${rev.brand} review`}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          reviewIdx === idx
                            ? "w-7 bg-gradient-to-r from-[#1d5eff] to-[#00b4d8]"
                            : "w-1.5 bg-[#cbd7ee] hover:bg-[#8da8de]"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: Tactile Fanned Layered Quote Card Deck */}
            <div>
              <div className="relative mx-auto max-w-2xl pb-6 pt-4 sm:px-6">
                {/* Back Peek Card 2 — Deep Ocean Navy */}
                <button
                  type="button"
                  onClick={() =>
                    setReviewIdx((prev) => (prev + 2) % REVIEWS.length)
                  }
                  aria-label={`Switch to ${REVIEWS[(reviewIdx + 2) % REVIEWS.length].brand} review`}
                  className="absolute inset-x-3 bottom-4 top-6 origin-bottom-left -rotate-[3deg] rounded-[30px] border border-cyan-300/20 bg-gradient-to-br from-[#061848] via-[#08245c] to-[#0b3b75] shadow-[0_24px_50px_-24px_rgba(6,24,72,0.5)] transition-transform duration-500 hover:-rotate-[4.5deg] sm:inset-x-5 sm:bottom-3 sm:top-7"
                >
                  <span className="sr-only">
                    Read {REVIEWS[(reviewIdx + 2) % REVIEWS.length].brand} review
                  </span>
                </button>

                {/* Back Peek Card 1 — Soft Ice & Cyan Layer */}
                <button
                  type="button"
                  onClick={() =>
                    setReviewIdx((prev) => (prev + 1) % REVIEWS.length)
                  }
                  aria-label={`Switch to ${REVIEWS[(reviewIdx + 1) % REVIEWS.length].brand} review`}
                  className="absolute inset-x-2 bottom-5 top-3 origin-top-right rotate-[2.5deg] rounded-[30px] border border-[#1d5eff]/20 bg-gradient-to-br from-[#e7f1ff] via-[#f2f8ff] to-[#def8ff] shadow-[0_20px_44px_-22px_rgba(29,94,255,0.28)] transition-transform duration-500 hover:rotate-[4deg] sm:inset-x-4 sm:top-2"
                >
                  <span className="sr-only">
                    Read {REVIEWS[(reviewIdx + 1) % REVIEWS.length].brand} review
                  </span>
                </button>

                {/* Front Active Spotlight Quote Card */}
                <article
                  key={activeReview.brand}
                  className="animate-fade-swap relative z-10 overflow-hidden rounded-[30px] border border-[#d6e3f8] bg-white p-7 shadow-[0_32px_70px_-28px_rgba(6,24,72,0.24)] sm:p-10"
                >
                  {/* Top Signature Gradient Accent Line */}
                  <span
                    className="absolute inset-x-0 top-0 h-[4px] bg-gradient-to-r from-[#061848] via-[#1d5eff] to-[#00d4e8]"
                    aria-hidden="true"
                  />

                  {/* Oversized Editorial Serif Quote Watermark */}
                  <span
                    className="pointer-events-none absolute -top-2 right-6 select-none font-serif text-[140px] font-bold leading-none text-[#1d5eff]/[0.07] sm:right-8 sm:text-[175px]"
                    aria-hidden="true"
                  >
                    ”
                  </span>

                  {/* Card Header: Stars + Brand + Verified Badge */}
                  <div className="relative flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 ring-1 ring-amber-200/80">
                      <span className="flex gap-0.5 text-amber-400">
                        {[0, 1, 2, 3, 4].map((s) => (
                          <Star key={s} size={13} fill="currentColor" />
                        ))}
                      </span>
                      <span className="text-[11px] font-bold text-amber-700">
                        5.0
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[10.5px] font-semibold text-emerald-700 ring-1 ring-emerald-200/80">
                        <CheckCircle2 size={12} />
                        Verified
                      </span>
                      <span className="rounded-full bg-[#eaf2ff] px-3 py-1 text-[11px] font-bold text-[#1447e6]">
                        {activeReview.brand}
                      </span>
                    </div>
                  </div>

                  {/* Pull-Quote Typography */}
                  <blockquote className="relative mt-7 text-[18px] font-medium leading-[1.62] tracking-[-0.015em] text-[#0c1d40] sm:text-[21px]">
                    “{activeReview.text}”
                  </blockquote>

                  {/* Author Footer */}
                  <div className="relative mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-[#dce6f7] pt-6">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#061848] via-[#1d5eff] to-[#00b4d8] text-base font-bold text-white shadow-[0_12px_24px_-10px_rgba(29,94,255,0.55)]">
                        {activeReview.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="text-[16px] font-bold text-[#07163b]">
                          {activeReview.name}
                        </h4>
                        <span className="text-xs font-medium text-[#546386]">
                          {activeReview.role}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setReviewIdx((prev) => (prev + 1) % REVIEWS.length)
                      }
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#dce6f7] bg-[#f8fbff] px-3.5 py-1.5 text-[11.5px] font-semibold text-[#1447e6] transition-all hover:border-[#1d5eff]/40 hover:bg-[#eaf2ff]"
                    >
                      Next Story <ArrowRight size={13} />
                    </button>
                  </div>
                </article>
              </div>

              {/* Partner Selector Dock */}
              <div
                role="tablist"
                aria-label="Partner testimonials"
                className="mx-auto mt-3 flex max-w-2xl flex-wrap justify-center gap-2 sm:px-6 lg:justify-start"
              >
                {REVIEWS.map((rev, idx) => {
                  const isActive = reviewIdx === idx;
                  return (
                    <button
                      key={rev.brand}
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setReviewIdx(idx)}
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                        isActive
                          ? "bg-[#061848] text-white shadow-[0_10px_24px_-10px_rgba(6,24,72,0.55)]"
                          : "border border-[#dce6f7] bg-[#f8fbff] text-[#435275] hover:border-[#1d5eff]/40 hover:text-[#1447e6]"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isActive ? "bg-[#00f0ff]" : "bg-[#9ab0d9]"
                        }`}
                      />
                      {rev.brand}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* PCS Training & Internship Spotlight (Ocean Blue + Cyan) */}
          <div
            className="pcs-reveal relative mt-8 overflow-hidden rounded-[30px] p-7 text-white shadow-[0_24px_60px_-24px_rgba(6,24,72,0.45)] sm:p-10 lg:p-12"
            style={{
              background:
                "radial-gradient(45% 95% at 95% 50%, rgba(0, 229, 255, 0.3) 0%, transparent 72%), linear-gradient(125deg, #04152e 0%, #062a5c 52%, #0a4e73 100%)",
            }}
          >
            <div className="relative z-10 flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-[#7ce8ff]">
                  <GraduationCap size={14} />
                  PCS Training &amp; Internships
                </span>
                <h3 className="mt-4 text-2xl font-bold leading-tight tracking-tight sm:text-[34px]">
                  Ready to level up your tech career with real projects?
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-cyan-50/80">
                  Hands-on courses, mentored internships, and final-year projects
                  guided by working engineers.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {["Full-Stack Web", "Python & AI", "Java", "Digital Marketing"].map(
                    (c) => (
                      <span
                        key={c}
                        className="rounded-full border border-cyan-200/20 bg-white/[0.08] px-3 py-1 text-xs font-medium text-cyan-50"
                      >
                        {c}
                      </span>
                    )
                  )}
                </div>
              </div>

              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <button
                  onClick={() => navigate("/training")}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-[#04152e] transition-all hover:-translate-y-0.5 hover:bg-cyan-50 hover:shadow-lg"
                >
                  Explore Academy <ArrowUpRight size={16} />
                </button>
                <button
                  onClick={() => navigate("/allcourses")}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-cyan-200/35 bg-white/[0.06] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-white/15"
                >
                  Browse Courses
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          9. COMPACT PRE-FOOTER CTA DOCK
          ================================================================= */}
      <section className="border-t border-[#e2ebf8] bg-[#f4f8ff] py-10 lg:py-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="pcs-reveal relative overflow-hidden rounded-[26px] border border-[#d6e3f8] bg-white px-6 py-6 shadow-[0_20px_50px_-28px_rgba(6,24,72,0.18)] sm:px-8 sm:py-7 lg:px-10">
            {/* Signature Top Accent Bar */}
            <span
              className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#061848] via-[#1d5eff] to-[#00d4e8]"
              aria-hidden="true"
            />
            {/* Subtle Ambient Cyan Glow */}
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#00b4d8]/[0.1] blur-[50px]"
              aria-hidden="true"
            />

            <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              {/* Left Copy */}
              <div className="max-w-xl">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1d5eff]/20 bg-[#f0f6ff] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.09em] text-[#1447e6]">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#00b4d8]" />
                    Let’s Build Together
                  </span>
                  <span className="text-[11px] font-medium text-[#647494]">
                    Replies within 24 hrs
                  </span>
                </div>

                <h2 className="mt-2.5 text-2xl font-bold leading-[1.12] tracking-[-0.03em] text-[#07163b] sm:text-[32px]">
                  Have a bold idea?{" "}
                  <span className="bg-gradient-to-r from-[#1d5eff] to-[#00b4d8] bg-clip-text font-serif font-semibold italic pr-1 text-transparent">
                    Let’s make it real.
                  </span>
                </h2>

                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#4f5f82] sm:text-[14px]">
                  Custom software, ready-to-launch products, or training — one
                  conversation away.
                </p>
              </div>

              {/* Right Compact Action Rail */}
              <div className="flex shrink-0 flex-col items-stretch gap-2.5 sm:items-start lg:items-end">
                <button
                  onClick={() => navigate("/contact")}
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#061848] px-6 py-3 text-[13.5px] font-bold text-white shadow-[0_12px_26px_-12px_rgba(6,24,72,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1d5eff]"
                >
                  Start a Conversation
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </button>

                <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start lg:justify-end">
                  <a
                    href="tel:+919363375657"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#dce6f7] bg-[#f8fbff] px-3.5 py-1.5 text-xs font-semibold text-[#304166] no-underline transition-all hover:border-[#1d5eff]/40 hover:bg-[#eaf2ff] hover:text-[#1447e6]"
                  >
                    <Phone size={12} className="text-[#1d5eff]" />
                    +91 93633 75657
                  </a>
                  <a
                    href="mailto:contact@pcstech.in"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#dce6f7] bg-[#f8fbff] px-3.5 py-1.5 text-xs font-semibold text-[#304166] no-underline transition-all hover:border-[#1d5eff]/40 hover:bg-[#eaf2ff] hover:text-[#1447e6]"
                  >
                    <Mail size={12} className="text-[#0077b6]" />
                    contact@pcstech.in
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
