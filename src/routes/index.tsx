import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";
import { Linkedin, Instagram, Clock, Calendar } from "lucide-react";
import { OrcaCursor } from "@/components/OrcaCursor";
import { PressPlay, TheRoute, ComparisonTable, FaqSection, BriefSection } from "@/components/Extra";
import { ShortsArcCarousel } from "@/components/ShortsArcCarousel";
import SixWaysSection from "@/components/SixWaysSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { DepthMeter } from "@/components/DepthMeter";
import { InteractiveFooterBrand } from "@/components/InteractiveFooterBrand";
import { HeroDashboard } from "@/components/HeroDashboard";
import breach from "@/assets/orca-breach.webp";
import studio from "@/assets/work/img_p3_1.webp";
import desk from "@/assets/work/img_p5_1.webp";
import l1 from "@/assets/work/img_p7_7.webp";
import l2 from "@/assets/work/img_p7_8.webp";
import l3 from "@/assets/work/img_p7_9.webp";
import l4 from "@/assets/work/img_p7_10.webp";
import s1 from "@/assets/work/img_p7_4.webp";
import s2 from "@/assets/work/img_p7_5.webp";
import s3 from "@/assets/work/img_p7_6.webp";
import t1 from "@/assets/work/img_p8_1.webp";
import t2 from "@/assets/work/img_p8_2.webp";
import t3 from "@/assets/work/img_p8_3.webp";
import t4 from "@/assets/work/img_p8_4.webp";
import t5 from "@/assets/work/img_p8_5.webp";
import t6 from "@/assets/work/img_p8_6.webp";
import logo from "@/assets/logo.png";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [
      { rel: "canonical", href: "https://orcavx.com" },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "shortcut icon", href: "/favicon.ico" },
      { rel: "apple-touch-icon", href: "/logo.png" },
    ],
    meta: [
      { title: "OrcaVX Media — Video Post-Production That Hunts Attention" },
      {
        name: "description",
        content:
          "Video editing and thumbnail design for doctors, lawyers, financial advisors, real estate agents, and creators. 24–48h turnaround.",
      },
      { property: "og:title", content: "OrcaVX Media — Video Post-Production Agency" },
      {
        property: "og:description",
        content: "Scroll-stopping long-form, viral shorts, and high-CTR thumbnails. Pod, Apex and Megalodon plans.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://orcavx.com" },
      { property: "og:image", content: "https://orcavx.com/logo.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "OrcaVX Media — Video Post-Production Agency" },
      {
        name: "twitter:description",
        content: "Scroll-stopping long-form, viral shorts, and high-CTR thumbnails. 24–48h turnaround.",
      },
      { name: "twitter:image", content: "https://orcavx.com/logo.png" },
    ],
  }),
  component: Index,
});

/* ---------- helpers ---------- */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (es) =>
        es.forEach(
          (e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target)),
        ),
      { threshold: 0.02, rootMargin: "80px 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function useIsScrolled(threshold = 40) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const isAbove = window.scrollY > threshold;
          setScrolled((prev) => (prev !== isAbove ? isAbove : prev));
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

function Fin({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="currentColor" aria-hidden>
      <path d="M8 58c10-2 18-10 22-22C34 22 40 10 52 4c-4 12-4 26 0 40 2 6 4 10 4 14H8z" />
    </svg>
  );
}

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <div className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

function Chapter({ n, title }: { n: string; title: string }) {
  return null;
}

function Tilt({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const rectRef = useRef<DOMRect | null>(null);

  return (
    <div
      ref={ref}
      className={`transition-transform duration-300 ease-out will-change-transform ${className}`}
      onMouseEnter={() => {
        if (ref.current) {
          rectRef.current = ref.current.getBoundingClientRect();
        }
      }}
      onMouseMove={(e) => {
        if (!ref.current) return;
        if (!rectRef.current) {
          rectRef.current = ref.current.getBoundingClientRect();
        }
        const r = rectRef.current;
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        ref.current.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8
          }deg) translateZ(0)`;
      }}
      onMouseLeave={() => {
        rectRef.current = null;
        if (ref.current) ref.current.style.transform = "";
      }}
    >
      {children}
    </div>
  );
}

function Bubbles() {
  const bubbleList = [
    // --- 6 Large Featured Bubbles (24px - 38px, high opacity ~0.80 - 0.90) ---
    { left: 12, size: 28, dur: 14, delay: 1, opacity: 0.85, drift: 16, tier: "large" },
    { left: 34, size: 36, dur: 18, delay: 4.5, opacity: 0.90, drift: -20, tier: "large" },
    { left: 58, size: 25, dur: 13, delay: 2, opacity: 0.80, drift: 14, tier: "large" },
    { left: 76, size: 38, dur: 19, delay: 7.5, opacity: 0.90, drift: -18, tier: "large" },
    { left: 88, size: 26, dur: 15, delay: 3, opacity: 0.82, drift: 12, tier: "large" },
    { left: 46, size: 32, dur: 16, delay: 9, opacity: 0.88, drift: -15, tier: "large" },

    // --- 8 Medium Bubbles (12px - 18px, medium opacity ~0.55 - 0.70) ---
    { left: 6, size: 14, dur: 11, delay: 0.5, opacity: 0.65, drift: -10, tier: "medium" },
    { left: 22, size: 16, dur: 13, delay: 5, opacity: 0.60, drift: 12, tier: "medium" },
    { left: 28, size: 12, dur: 12, delay: 3, opacity: 0.55, drift: -8, tier: "medium" },
    { left: 52, size: 18, dur: 14, delay: 6.5, opacity: 0.70, drift: 15, tier: "medium" },
    { left: 68, size: 15, dur: 12.5, delay: 1.5, opacity: 0.65, drift: -12, tier: "medium" },
    { left: 82, size: 17, dur: 13.5, delay: 8, opacity: 0.68, drift: 10, tier: "medium" },
    { left: 94, size: 13, dur: 11.5, delay: 4, opacity: 0.58, drift: -9, tier: "medium" },
    { left: 40, size: 16, dur: 15, delay: 10.5, opacity: 0.62, drift: 11, tier: "medium" },

    // --- 18 Small Ambient Micro-Bubbles (4px - 9px, delicate lower opacity ~0.20 - 0.38) ---
    { left: 3, size: 5, dur: 9, delay: 0, opacity: 0.25, drift: -6, tier: "small" },
    { left: 9, size: 7, dur: 10, delay: 2.5, opacity: 0.32, drift: 7, tier: "small" },
    { left: 16, size: 4, dur: 8, delay: 4, opacity: 0.22, drift: -5, tier: "small" },
    { left: 19, size: 6, dur: 9.5, delay: 6, opacity: 0.28, drift: 6, tier: "small" },
    { left: 25, size: 8, dur: 11, delay: 1.2, opacity: 0.35, drift: -8, tier: "small" },
    { left: 31, size: 5, dur: 8.5, delay: 7.2, opacity: 0.24, drift: 5, tier: "small" },
    { left: 43, size: 7, dur: 10.5, delay: 3.5, opacity: 0.30, drift: -7, tier: "small" },
    { left: 49, size: 4, dur: 7.5, delay: 5.5, opacity: 0.20, drift: 6, tier: "small" },
    { left: 55, size: 8, dur: 11.5, delay: 0.8, opacity: 0.36, drift: -9, tier: "small" },
    { left: 64, size: 6, dur: 9, delay: 8.2, opacity: 0.26, drift: 7, tier: "small" },
    { left: 71, size: 5, dur: 8, delay: 2.2, opacity: 0.23, drift: -5, tier: "small" },
    { left: 79, size: 9, dur: 12, delay: 4.8, opacity: 0.38, drift: 8, tier: "small" },
    { left: 85, size: 6, dur: 9.5, delay: 9.5, opacity: 0.27, drift: -6, tier: "small" },
    { left: 91, size: 4, dur: 7, delay: 1.8, opacity: 0.22, drift: 5, tier: "small" },
    { left: 96, size: 7, dur: 10, delay: 6.8, opacity: 0.31, drift: -7, tier: "small" },
    { left: 14, size: 5, dur: 8.5, delay: 11, opacity: 0.25, drift: 6, tier: "small" },
    { left: 61, size: 6, dur: 9.2, delay: 10.2, opacity: 0.28, drift: -5, tier: "small" },
    { left: 80, size: 8, dur: 11, delay: 12, opacity: 0.34, drift: 7, tier: "small" },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {bubbleList.map((x, i) => {
        const isLarge = x.tier === "large";
        const isMedium = x.tier === "medium";
        return (
          <span
            key={i}
            className="bubble"
            style={{
              left: `${x.left}%`,
              width: x.size,
              height: x.size,
              animationDuration: `${x.dur}s`,
              animationDelay: `${x.delay}s`,
              border: isLarge
                ? "1px solid rgba(165, 206, 224, 0.45)"
                : isMedium
                  ? "1px solid rgba(165, 206, 224, 0.3)"
                  : "1px solid rgba(165, 206, 224, 0.2)",
              background: isLarge
                ? "rgba(255, 255, 255, 0.08)"
                : isMedium
                  ? "rgba(255, 255, 255, 0.04)"
                  : "transparent",
              ["--bubble-opacity" as any]: x.opacity,
              ["--bubble-drift" as any]: `${x.drift}px`,
            }}
          />
        );
      })}
    </div>
  );
}

/* ---------- data ---------- */
const waters = [
  {
    name: "Healthcare",
    line: "Empathy meets authority.",
    tags: ["Provider intros", "Explainers", "FAQ reels"],
    description:
      "We transform raw clinical, consultation, and talking-head footage into polished provider introductions, procedure explainers, and patient FAQ reels. With clean medical callouts, accessible captions, and calm, trustworthy pacing, we help doctors, clinics, and health brands educate patients and build immediate credibility online.",
  },
  {
    name: "Legal",
    line: "Clarity without jargon.",
    tags: ["Process explainers", "Thought leadership", "Q&A shorts"],
    description:
      "We turn complex legal breakdowns, client-intake FAQs, and multi-cam interview recordings into crisp, jargon-free process explainers and high-impact thought leadership. Every cut pairs authoritative pacing with sharp kinetic typography and clean sound design so prospective clients trust your firm before they ever book a call.",
  },
  {
    name: "Finance",
    line: "Stability, visualised.",
    tags: ["Market updates", "Webinar cutdowns", "Literacy series"],
    description:
      "We convert long-form webinars, portfolio reviews, and market commentary into data-backed video updates and educational cutdowns. By weaving in custom animated charts, key-takeaway callouts, and structured storytelling, we help advisors and fintech teams simplify complex numbers and convert viewers into long-term clients.",
  },
  {
    name: "Real Estate",
    line: "Sell the lifestyle.",
    tags: ["Listing tours", "Neighbourhood guides", "Market reports"],
    description:
      "We craft cinematic listing tours, neighborhood lifestyle guides, and punchy local market report reels from your raw drone, gimbal, and walkthrough footage. From speed-ramped room transitions and rich color grading to immersive audio and location overlays, we showcase every property so buyers feel the space before stepping inside.",
  },
];

const plans = [
  {
    name: "Pod",
    price: "999",
    tag: "Solo creators & small practices",
    lf: 2,
    sf: 12,
    th: 14,
    extra: ["Up to 1080p", "10 min renders", "48–72h turnaround"],
  },
  {
    name: "Apex",
    price: "1,899",
    tag: "Growing teams, weekly cadence",
    lf: 4,
    sf: 16,
    th: 20,
    extra: ["All 4 edit styles", "Subtitles & show notes", "9:16 · 1:1 · 16:9 pack"],
    hot: true,
  },
  {
    name: "Megalodon",
    price: "2,399",
    tag: "Brands running full-funnel",
    lf: 8,
    sf: 28,
    th: 36,
    extra: ["Up to 4K + color grade", "Unlimited revisions", "24h rush included"],
  },
];

/* ---------- WaterRow: hover-expandable industry card ---------- */
function WaterRow({
  w,
}: {
  w: { name: string; line: string; tags: string[]; description: string };
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      role="button"
      tabIndex={0}
      className="group cursor-pointer py-10 transition-all duration-500 hover:pl-6 focus:outline-none"
      onClick={() => setHovered((prev) => !prev)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setHovered((prev) => !prev);
        }
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Top row: icon + name + tagline / tags */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-6">
          <Fin className="h-8 w-8 -translate-x-4 text-primary opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100" />
          <h3 className="font-display text-4xl font-bold transition-colors group-hover:text-primary md:text-6xl">
            {w.name}
          </h3>
        </div>
        <div className="md:pr-20 md:text-right">
          <p className="text-lg">{w.line}</p>
          <p className="mt-1 text-sm text-muted-foreground">{w.tags.join(" · ")}</p>
        </div>
      </div>

      {/* Dropdown description */}
      <div
        className={`grid transition-[grid-template-rows,opacity] duration-400 ease-out ${hovered ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
      >
        <div className="min-h-0 overflow-hidden">
          <p className="mt-4 max-w-3xl border-l-2 border-primary/40 pl-5 text-base md:text-lg leading-relaxed text-muted-foreground">
            {w.description}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---------- page ---------- */
function Index() {
  useReveal();
  const isScrolled = useIsScrolled(40);
  const [activeSection, setActiveSection] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroVideoPlaying, setHeroVideoPlaying] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const doodleRef = useRef<HTMLDivElement>(null);
  const [heroGlassHeight, setHeroGlassHeight] = useState<number | null>(null);

  // Water glide cursor motion state
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 120, damping: 20, mass: 0.8 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 20, mass: 0.8 });
  // Second wave for organic trailing fluid ripple delay
  const trailX = useSpring(mouseX, { stiffness: 65, damping: 24, mass: 1.4 });
  const trailY = useSpring(mouseY, { stiffness: 65, damping: 24, mass: 1.4 });
  const [isPointerInHero, setIsPointerInHero] = useState(false);

  const heroRectRef = useRef<DOMRect | null>(null);

  const handleHeroPointerEnter = () => {
    if (heroRef.current) {
      heroRectRef.current = heroRef.current.getBoundingClientRect();
    }
    setIsPointerInHero(true);
  };

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!heroRef.current) return;
    if (!heroRectRef.current) {
      heroRectRef.current = heroRef.current.getBoundingClientRect();
    }
    const rect = heroRectRef.current;
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
    if (!isPointerInHero) setIsPointerInHero(true);
  };

  const handleHeroPointerLeave = () => {
    heroRectRef.current = null;
    setIsPointerInHero(false);
  };

  useEffect(() => {
    if (heroRef.current) {
      const rect = heroRef.current.getBoundingClientRect();
      heroRectRef.current = rect;
      mouseX.set(rect.width / 2);
      mouseY.set(240);
    }
  }, [mouseX, mouseY]);

  useEffect(() => {
    let rafId: number;
    const updateGlassHeight = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (!heroRef.current || !doodleRef.current) return;
        const heroRect = heroRef.current.getBoundingClientRect();
        const doodleRect = doodleRef.current.getBoundingClientRect();
        const halfway = (doodleRect.top - heroRect.top) + (doodleRect.height / 2);
        setHeroGlassHeight(Math.round(halfway));
      });
    };

    updateGlassHeight();
    const handleResize = () => {
      heroRectRef.current = null;
      updateGlassHeight();
    };
    window.addEventListener("resize", handleResize, { passive: true });
    const observer = new ResizeObserver(updateGlassHeight);
    if (doodleRef.current) observer.observe(doodleRef.current);
    if (heroRef.current) observer.observe(heroRef.current);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const sectionIds = ["six-ways", "exhibit", "waters", "route", "plans", "brief"];
    let ticking = false;
    let sectionTops: { id: string; top: number }[] = [];

    const measureTops = () => {
      sectionTops = sectionIds
        .map((id) => {
          const el = document.getElementById(id);
          return el ? { id, top: el.getBoundingClientRect().top + window.scrollY } : null;
        })
        .filter((item): item is { id: string; top: number } => Boolean(item));
    };

    measureTops();
    window.addEventListener("resize", measureTops, { passive: true });

    const handleScroll = () => {
      const scrollPos = window.scrollY + 220;
      let current = "";
      for (const item of sectionTops) {
        if (scrollPos >= item.top) {
          current = item.id;
        }
      }
      if (window.scrollY < 300) {
        current = "";
      }
      setActiveSection((prev) => (prev !== current ? current : prev));
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(handleScroll);
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener("resize", measureTops);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const handleSelectPlan = (planName: string) => {
    const planKey = planName.toLowerCase();
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("orcavx:select-plan", { detail: { plan: planName } }),
      );
      window.history.pushState(null, "", `#brief-${planKey}`);

      const briefEl = document.getElementById("brief");
      if (briefEl) {
        const headerOffset = 80;
        const elementPosition = briefEl.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }

      setTimeout(() => {
        const nameInput = document.getElementById("form-name");
        if (nameInput) {
          nameInput.focus({ preventScroll: true });
        }
      }, 500);
    }
  };

  const navItems = [
    { label: "Six Ways", href: "#six-ways", id: "six-ways", subtitle: "Hunting Styles" },
    { label: "The Exhibit", href: "#exhibit", id: "exhibit", subtitle: "Work & Reels" },
    { label: "Our Waters", href: "#waters", id: "waters", subtitle: "Healthcare & Niches" },
    { label: "The Route", href: "#route", id: "route", subtitle: "Sticky Notes" },
    { label: "Pod Plans", href: "#plans", id: "plans", subtitle: "Pricing & Tiers" },
  ];

  return (
    <main
      className="relative overflow-x-clip text-[#EBEBEB]"
      style={{
        background:
          "linear-gradient(180deg, #185AA6 0%, #16508A 10%, #13447B 22%, #10386C 38%, #0E2E5B 54%, #0B244D 70%, #081B3C 86%, #051228 100%)",
      }}
    >
      {/* depth meter */}
      <DepthMeter />

      {/* nav */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 md:pt-5">
        <nav
          className={`pointer-events-auto mx-auto flex max-w-6xl items-center justify-between rounded-full border px-4 py-2.5 sm:px-5 backdrop-blur-md transition-all duration-300 ${isScrolled
            ? "border-white/15 bg-[#061730]/90 shadow-md"
            : "border-[#7DD3FC]/30 bg-[#071F42]/85 shadow-sm"
            }`}
        >
          {/* Logo */}
          <a
            href="#top"
            onClick={() => setMobileMenuOpen(false)}
            className="group flex items-center gap-3 font-display text-lg font-extrabold sm:text-xl pl-1 drop-shadow-xs"
          >
            <img
              src={logo}
              alt="OrcaVX official logo"
              width="36"
              height="36"
              decoding="async"
              className="h-8.5 w-8.5 sm:h-9 sm:w-9 rounded-lg object-contain transition-transform duration-200 group-hover:scale-105"
            />
            <span className="text-white font-extrabold tracking-wider font-display">
              ORCA<span className="ml-1 tracking-widest text-stroke-gilroy font-gilroy">VX</span>
            </span>
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden items-center gap-1 md:flex lg:gap-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative rounded-full px-3.5 py-2 text-sm font-medium tracking-normal transition-colors duration-200 ${isActive
                    ? "bg-white/20 text-white font-semibold"
                    : "text-[#E0F2FE] hover:bg-white/10 hover:text-white"
                    }`}
                >
                  <span className="relative z-10 flex items-center gap-1.5">
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
                    )}
                    {item.label}
                  </span>
                </a>
              );
            })}
          </div>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#brief"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-md bg-[#EBEBEB] px-5 py-2.5 text-sm font-semibold text-[#10367D] shadow-sm transition-all duration-200 hover:bg-white hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              Send brief
            </a>

            {/* Accessible Mobile hamburger toggle button (min 44px tap target) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="pointer-events-auto mx-auto mt-2 max-w-6xl rounded-2xl border border-white/20 bg-[#071F42]/95 px-4 pb-4 pt-3 backdrop-blur-md shadow-xl md:hidden animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-2 text-xs font-semibold uppercase tracking-wider text-[#94BBD6]">
              <span>Navigation</span>
            </div>
            <div className="flex flex-col gap-1">
              {navItems.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between rounded-lg px-4 py-3 min-h-[44px] text-base font-medium transition-colors duration-200 ${isActive
                      ? "bg-white/15 text-white font-semibold"
                      : "text-white/90 hover:bg-white/10 hover:text-white"
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-[#94BBD6]">0{idx + 1}</span>
                      <span>{item.label}</span>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* 1. Hero */}
      <section
        id="top"
        ref={heroRef}
        onPointerMove={handleHeroPointerMove}
        onPointerEnter={handleHeroPointerEnter}
        onPointerLeave={handleHeroPointerLeave}
        className="relative overflow-hidden flex flex-col pt-24 md:pt-32"
        style={{
          minHeight: 720,
          background: "transparent",
        }}
      >
        {/* ── Upper Hero Zone: Liquid Water Light & Glide Gradient ── */}
        <div
          className="pointer-events-none absolute top-0 left-0 right-0 overflow-hidden"
          style={{
            height: heroGlassHeight !== null ? `${heroGlassHeight}px` : "58%",
            zIndex: 0,
            background: "linear-gradient(180deg, #1B5EA8 0%, #2068BA 35%, #2570C8 60%, #1A5EAA 100%)",
            maskImage: "linear-gradient(to bottom, black 80%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, black 80%, transparent 100%)",
          }}
          aria-hidden="true"
        >
          {/* 1. Kaiko-style ambient sweeping horizontal liquid light beam */}
          <div
            style={{
              position: "absolute",
              top: "32%",
              left: "-20%",
              right: "-20%",
              height: "360px",
              background:
                "linear-gradient(105deg, rgba(254, 246, 218, 0.88) 0%, rgba(220, 248, 230, 0.76) 24%, rgba(125, 218, 252, 0.65) 55%, rgba(254, 244, 214, 0.82) 100%)",
              filter: "blur(52px)",
              transform: "rotate(-2.5deg)",
              pointerEvents: "none",
            }}
          />

          {/* 2. Fluid trailing water glow (champagne ivory to sunlit cyan) that glides with cursor */}
          <motion.div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              x: trailX,
              y: trailY,
              width: 780,
              height: 520,
              transform: "translate(-50%, -50%)",
              opacity: isPointerInHero ? 0.95 : 0.72,
              transition: "opacity 0.5s ease",
              background:
                "radial-gradient(ellipse 65% 55% at 50% 50%, rgba(255, 251, 230, 0.95) 0%, rgba(254, 240, 195, 0.85) 22%, rgba(220, 248, 230, 0.65) 45%, rgba(125, 218, 252, 0.45) 68%, transparent 82%)",
              filter: "blur(46px)",
              willChange: "transform",
              pointerEvents: "none",
            }}
          />

          {/* 3. Responsive primary water surge aura directly under cursor */}
          <motion.div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              x: springX,
              y: springY,
              width: 440,
              height: 380,
              transform: "translate(-50%, -50%)",
              opacity: isPointerInHero ? 0.98 : 0.75,
              transition: "opacity 0.35s ease",
              background:
                "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(255, 255, 245, 0.98) 0%, rgba(254, 245, 215, 0.88) 28%, rgba(125, 218, 252, 0.60) 60%, transparent 78%)",
              filter: "blur(32px)",
              willChange: "transform",
              pointerEvents: "none",
            }}
          />

          {/* Reeded Glass Pillars: Crisp architectural texture rendered as a single GPU-accelerated pattern */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              overflow: "hidden",
              opacity: 0.88,
              backgroundImage:
                "repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.22) 0px, rgba(255, 255, 255, 0.16) 1px, rgba(255, 255, 255, 0.03) 12px, rgba(8, 28, 68, 0.16) 23px, rgba(6, 22, 54, 0.2) 24px)",
              pointerEvents: "none",
            }}
          />

          {/* Soft water accent line */}
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: "15%",
              right: "15%",
              height: "1px",
              background: "radial-gradient(ellipse at center, rgba(56, 189, 248, 0.6) 0%, rgba(56, 189, 248, 0) 80%)",
            }}
          />
        </div>

        {/* ── Main hero content ── */}
        <div
          className="relative mx-auto w-full flex-1 flex flex-col items-center px-6"
          style={{ maxWidth: 1200, position: "relative", zIndex: 10 }}
        >
          <div className="w-full flex flex-col items-center text-center pb-8">
            {/* Headline + subtext group with backdrop protection against bright cursor lighting */}
            <div className="flex flex-col items-center max-w-2xl relative z-10">
              {/* ORCAVX wordmark: ORCA solid white, VX outlined, unified font & sizing with crisp drop shadow */}
              <h1 className="font-display font-extrabold text-5xl sm:text-7xl lg:text-8xl tracking-tight m-0 p-0 flex items-center justify-center leading-none drop-shadow-[0_4px_24px_rgba(7,22,48,0.65)]">
                <span className="text-white font-display">ORCA</span>
                <span className="text-stroke-gilroy font-gilroy">
                  VX
                </span>
              </h1>

              {/* Description (Readable type, line-height 1.6, line-length 55ch, protected contrast against ambient light) */}
              <p className="mt-6 font-sans text-base sm:text-lg leading-relaxed text-[#F0F9FF] max-w-xl text-center drop-shadow-[0_2px_12px_rgba(7,22,48,0.7)]">
                We turn raw footage into high retention YouTube videos, viral Shorts, and click worthy thumbnails with 24 to 48 hour turnarounds.
              </p>

              {/* CTA buttons row (4pt/8pt grid, 48px height, high-contrast elevated surface) */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                {/* Primary CTA */}
                <a
                  href="#brief"
                  className="inline-flex h-12 min-h-[48px] items-center justify-center gap-2.5 rounded-md bg-[#10367D] px-6 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:bg-[#1A4EA0] hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] active:scale-98"
                >
                  <span>Start your project</span>
                  <Fin className="h-3.5 w-3.5 text-white shrink-0" />
                </a>

                {/* Secondary CTA / Watch Showreel (Scroll down action) */}
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById("hero-dashboard-view");
                    el?.scrollIntoView({ behavior: "smooth", block: "center" });
                  }}
                  className="inline-flex h-12 min-h-[48px] items-center justify-center gap-2.5 rounded-md border border-[#10367D]/25 bg-[#EBEBEB] px-6 text-sm font-semibold text-[#10367D] shadow-md transition-all duration-200 hover:bg-white hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] active:scale-98"
                >
                  <span>Watch showreel</span>
                  <span className="text-xs text-[#10367D]" aria-hidden>▶</span>
                </button>
              </div>
            </div>

            {/* ── Doodle Frame (Centered, cinematic max width 980px, zIndex 10) ── */}
            <div
              ref={doodleRef}
              id="hero-dashboard-view"
              className="relative w-full max-w-[980px] mx-auto"
              style={{
                marginTop: 48,
                marginBottom: 60,
                position: "relative",
                zIndex: 10,
              }}
            >
              <HeroDashboard
                isPlaying={heroVideoPlaying}
                onTogglePlay={() => setHeroVideoPlaying((prev) => !prev)}
              />
            </div>

          </div>
        </div>
      </section>

      {/* 2. Smart. Fast. Relentless.: The core value proposition, right under the hero */}
      <section id="about" className="relative mx-auto max-w-7xl px-6 py-24 md:py-36">
        <div className="grid items-center gap-16 md:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-5xl font-bold leading-tight md:text-7xl">
              Smart. Fast.
              <br />
              <span className="text-[#38BDF8]">Relentless.</span>
            </h2>
            <p className="mt-8 max-w-md text-lg text-[#E0F2FE]">
              Like an orca pod, we move as one: editors, designers and colorists turning raw
              footage into high retention stories, so you can focus on creating.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <Tilt className="relative">
              <div className="overflow-hidden rounded-2xl shadow-xl">
                <img
                  src={studio}
                  alt="Editor at multi-monitor workstation"
                  loading="lazy"
                  decoding="async"
                  width="480"
                  height="600"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 rounded-xl border border-[#A5CEE0]/40 bg-[#10367D] p-6 shadow-md">
                <p className="font-display text-4xl font-bold text-white">24h</p>
                <p className="text-xs uppercase tracking-widest text-[#BAE6FD]">
                  Fastest turnaround
                </p>
              </div>
            </Tilt>
          </Reveal>
        </div>
      </section>

      {/* Marquee Strip above Press Play (Seamless oceanic fluid bar) */}
      <div className="overflow-hidden border-y border-white/15 bg-white/[0.04] backdrop-blur-xs py-6 text-white">
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap text-4xl font-bold md:text-6xl font-display">
          {Array.from({ length: 2 }).flatMap((_, k) =>
            ["Long-form", "Shorts", "Thumbnails", "Color", "Sound", "Story"].map((w, i) => (
              <span key={`${k}${i}`} className="flex items-center gap-12">
                <span className={i % 2 ? "text-stroke" : ""}>{w}</span>
                <Fin className="h-8 w-8 text-[#38BDF8]" />
              </span>
            )),
          )}
        </div>
      </div>

      {/* 3. Press play: A quick showreel so people see proof within the first scroll */}
      <PressPlay />

      {/* 4. Six ways we swim (the services grid): Interview, Presenter, Screencast, Showcase, Shorts, Thumbnails */}
      <SixWaysSection />

      {/* 5. Hall I Long form, Hall II Shorts, Hall III Thumbnails: The portfolio in matching order */}
      <section id="exhibit" className="relative py-20 md:py-28 overflow-x-clip">
        {/* Hall I — Long Form */}
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <h2 className="font-display text-5xl font-bold md:text-7xl">
              Hall I : <span className="text-[#38BDF8]">Long form</span>
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 overflow-hidden">
          <div className="flex w-max gap-6 animate-marquee-slow-reverse">
            {[l1, l2, l3, l4, l1, l2, l3, l4].map((src, i) => (
              <div key={i} className="w-80 shrink-0 md:w-[28rem]">
                <Frame src={src} label={`No. 0${(i % 4) + 1}`} ratio="aspect-video" />
              </div>
            ))}
          </div>
        </div>

        {/* Hall II — Shorts */}
        <div className="mx-auto mt-20 md:mt-24 max-w-7xl px-6">
          <Reveal>
            <h2 className="font-display text-5xl font-bold md:text-7xl">
              Hall II : <span className="text-stroke-gilroy font-gilroy">Shorts</span>
            </h2>
          </Reveal>
        </div>

        <div className="mt-10 overflow-hidden">
          <ShortsArcCarousel />
        </div>

        {/* Hall III — Thumbnails */}
        <div className="mx-auto mt-20 md:mt-24 max-w-7xl px-6">
          <Reveal>
            <h2 className="font-display text-5xl font-bold md:text-7xl">
              Hall III : <span className="text-[#38BDF8]">Thumbnails</span>
            </h2>
          </Reveal>
        </div>

        <div className="mt-16 overflow-hidden">
          <div className="flex w-max gap-6 animate-marquee-slow">
            {[t1, t2, t3, t4, t5, t6, t1, t2, t3, t4, t5, t6].map((src, i) => (
              <div key={i} className="w-80 shrink-0 md:w-[28rem]">
                <Frame src={src} label={`No. 0${(i % 6) + 1}`} ratio="aspect-video" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Where we swim: Healthcare, Legal, Finance, Real Estate */}
      <section id="waters" className="relative overflow-hidden bg-deep py-20 md:py-28">
        <img
          src={desk}
          alt=""
          aria-hidden
          loading="lazy"
          decoding="async"
          width="1920"
          height="1080"
          className="absolute inset-0 h-full w-full object-cover opacity-10"
        />
        <div className="relative mx-auto max-w-7xl px-6">
          <Reveal>
            <h2 className="mb-14 font-display text-5xl font-bold md:text-7xl">
              Where we <span className="text-[#38BDF8]">swim</span>.
            </h2>
          </Reveal>
          <div className="divide-y divide-border border-y border-border">
            {waters.map((w, i) => (
              <Reveal key={w.name} delay={i * 80}>
                <WaterRow w={w} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. The route (Drop, Hunt, Craft, Surface): Process before price */}
      <TheRoute />

      {/* Praise from the Pod: Verified Client Stories & Testimonials */}
      <TestimonialsSection />

      {/* 8. Pick your size: The Pod, Apex and Megalodon pricing cards */}
      <section id="plans" className="relative mx-auto max-w-7xl px-6 pt-16 pb-10 md:pt-24 md:pb-14">
        <Reveal>
          <h2 className="mb-14 font-display text-5xl font-bold md:text-7xl">
            Pick your <span className="text-stroke-gilroy font-gilroy">size</span>.
          </h2>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-3 items-stretch">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 120} className="h-full flex flex-col">
              <Tilt className="h-full flex flex-col flex-1">
                <div
                  onClick={() => handleSelectPlan(p.name)}
                  className={`group relative h-full flex flex-col flex-1 overflow-hidden rounded-2xl border p-8 transition-all duration-300 hover:shadow-2xl cursor-pointer ${p.hot
                    ? "border-2 border-[#38BDF8] bg-[#0E2F5E] text-white shadow-xl scale-[1.02]"
                    : "border border-white/20 bg-[#10367D] text-white shadow-md hover:border-[#38BDF8]"
                    }`}
                >
                  {p.hot && (
                    <span className="absolute right-6 top-6 rounded-full bg-[#38BDF8] px-3 py-1 text-xs uppercase tracking-wider text-[#061730] font-bold shadow-md">
                      Popular
                    </span>
                  )}
                  {/* Consistent height icon container ensures identical baseline for plan name & pricing */}
                  <div className="h-16 flex items-end mb-8">
                    <Fin
                      className={`${p.hot ? "text-[#38BDF8]" : "text-[#90CDF4]"} ${["h-8 w-8", "h-12 w-12", "h-16 w-16"][i]}`}
                    />
                  </div>
                  <h3 className="font-display text-3xl font-bold text-white">{p.name}</h3>
                  <p className="mt-1 text-sm text-[#BAE6FD]">{p.tag}</p>
                  <p className="mt-8 font-display text-5xl font-bold text-white">
                    ${p.price}
                    <span className="text-base font-normal text-[#BAE6FD]/80">/mo</span>
                  </p>
                  <div className="mt-8 grid grid-cols-3 gap-2 border-y border-white/15 py-6 text-center">
                    {[
                      ["Long", p.lf],
                      ["Shorts", p.sf],
                      ["Thumbs", p.th],
                    ].map(([k, v]) => (
                      <div key={k as string}>
                        <p className={`font-display text-2xl font-bold ${p.hot ? "text-[#38BDF8]" : "text-[#90CDF4]"}`}>{v}</p>
                        <p className="text-[10px] uppercase tracking-widest text-[#BAE6FD]/80">
                          {k}
                        </p>
                      </div>
                    ))}
                  </div>
                  <ul className="mt-6 space-y-2 text-sm flex-1 text-[#F0F9FF]">
                    {p.extra.map((e) => (
                      <li key={e} className="flex items-center gap-2">
                        <span className="text-[#38BDF8] font-bold">✓</span>
                        <span>{e}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#brief"
                    onClick={(e) => {
                      e.stopPropagation();
                      e.preventDefault();
                      handleSelectPlan(p.name);
                    }}
                    className={`mt-8 flex h-12 min-h-[44px] items-center justify-center rounded-md py-3.5 text-center text-sm font-semibold transition-colors ${p.hot
                      ? "bg-[#38BDF8] text-[#061730] hover:bg-white"
                      : "bg-[#EBEBEB] text-[#10367D] hover:bg-white"
                      }`}
                  >
                    Start with {p.name}
                  </a>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 9. Size up the pod: Comparison table placed directly under cards */}
      <ComparisonTable />

      {/* 10. Echoes (FAQ): Answers doubts right after pricing */}
      <FaqSection />

      {/* 11. Send a brief: Contact form when ready */}
      <BriefSection />

      {/* 12. Let’s make a splash: The closing CTA */}
      <section
        id="contact"
        className="relative flex py-16 md:py-24 items-center justify-center overflow-hidden"
      >
        <img
          src={breach}
          alt="Orca breaching from the ocean"
          loading="lazy"
          decoding="async"
          width={1600}
          height={1088}
          className="absolute inset-0 h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#081B3C] via-[#061530]/65 to-[#051228]" />
        <Bubbles />
        <div className="relative z-10 px-6 text-center">
          <Reveal>
            <h2 className="font-display text-6xl font-extrabold leading-none md:text-[9rem]">
              Let's make
              <br />
              <span className="text-[#38BDF8]">a splash.</span>
            </h2>
          </Reveal>
        </div>
      </section>

      {/* 13. Footer (Hadal Trench Seafloor Depth) */}
      <footer className="relative overflow-hidden border-t border-white/10 bg-[#051228] px-6 pt-16 pb-12 md:pt-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 md:grid-cols-12">
            {/* Left Column: Brand, Description, Socials */}
            <div className="lg:col-span-4 flex flex-col justify-between">
              <div>
                <span className="flex items-center gap-3 font-display text-2xl font-bold tracking-tight text-white">
                  <img
                    src={logo}
                    alt="OrcaVX official logo"
                    width="32"
                    height="32"
                    decoding="async"
                    className="h-8 w-8 rounded-lg object-contain"
                  />
                  OrcaVX Media
                </span>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
                  Post-production that hunts attention for doctors, lawyers, financial advisors, and creators.
                </p>

                {/* Social Icon Buttons (Accessible 44px min tap targets) */}
                <div className="mt-6 flex items-center gap-3">
                  <a
                    href="https://www.instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram profile"
                    className="flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-white/15 bg-[#10367D] text-slate-200 transition-colors duration-200 hover:border-white/30 hover:bg-[#1A4EA0] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                  >
                    <Instagram className="h-5 w-5" />
                  </a>
                  <a
                    href="https://www.linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn company page"
                    className="flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-white/15 bg-[#10367D] text-slate-200 transition-colors duration-200 hover:border-white/30 hover:bg-[#1A4EA0] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Columns (4 Structured Columns Matching Reference Design & Website Content) */}
            <div className="lg:col-span-8 grid grid-cols-2 gap-8 sm:grid-cols-4">
              {[
                {
                  title: "The Exhibit",
                  links: [
                    ["Long-Form", "#exhibit"],
                    ["Shorts", "#exhibit"],
                    ["Thumbnails", "#exhibit"],
                    ["Showreel", "#reels"],
                    ["Six Ways", "#six-ways"],
                  ],
                },
                {
                  title: "Process & Plans",
                  links: [
                    ["The Route", "#route"],
                    ["Pod", "#plans"],
                    ["Apex", "#plans"],
                    ["Megalodon", "#plans"],
                    ["Compare plans", "#compare"],
                  ],
                },
                {
                  title: "Company",
                  links: [
                    ["About Us", "#about"],
                    ["Our Waters", "#waters"],
                    ["Send a brief", "#brief"],
                    ["Client reviews", "#testimonials"],
                    ["FAQ", "#faq"],
                  ],
                },
                {
                  title: "Legal",
                  links: [
                    ["Privacy Policy", "#brief"],
                    ["Terms of Service", "#brief"],
                    ["Cookie Policy", "#brief"],
                    ["Refund Policy", "#brief"],
                    ["Sitemap", "#top"],
                  ],
                },
              ].map((col) => (
                <div key={col.title}>
                  <p className="mb-4 text-sm font-semibold text-white">
                    {col.title}
                  </p>
                  <ul className="space-y-3 text-sm text-slate-400">
                    {col.links.map(([label, href]) => (
                      <li key={label}>
                        <a
                          href={href}
                          className="transition-colors duration-200 hover:text-white"
                        >
                          {label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive cursor-following blue spotlight brand text inspired by huly.io */}
          <InteractiveFooterBrand />

          <div className="flex flex-col items-center justify-between gap-4 border-t border-white/15 py-8 text-xs text-slate-300 md:flex-row">
            <span>© {new Date().getFullYear()} OrcaVX Media · All rights reserved</span>
            <div className="flex gap-6">
              <a href="#brief" className="hover:text-primary">
                Privacy
              </a>
              <a href="#brief" className="hover:text-primary">
                Terms
              </a>
              <a href="#brief" className="hover:text-primary">
                Refund policy
              </a>
            </div>
            <a href="#top" className="group flex items-center gap-2 hover:text-primary">
              Back to surface{" "}
              <Fin className="h-4 w-4 transition-transform group-hover:-translate-y-1" />
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}

function Frame({ src, label, ratio }: { src: string; label: string; ratio: string }) {
  return (
    <figure className="group">
      <div className={`relative overflow-hidden rounded-2xl border border-white/20 bg-[#10367D] ${ratio}`}>
        <img
          src={src}
          alt={label}
          loading="lazy"
          decoding="async"
          width="448"
          height="252"
          className="h-full w-full object-cover transition-all duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-[#071630]/60 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <span className="absolute bottom-4 left-4 flex translate-y-4 items-center gap-2 text-xs uppercase tracking-widest text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <Fin className="h-4 w-4 text-[#38BDF8]" /> View
        </span>
      </div>
      <figcaption className="mt-3 flex justify-between text-xs uppercase tracking-widest text-[#BAE6FD]">
        <span>{label}</span>
        <span>OrcaVX</span>
      </figcaption>
    </figure>
  );
}
