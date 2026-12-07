import { useState, useEffect, useRef, useCallback } from "react";
import { Star, Quote } from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  channelOrCompany: string;
  avatar: string;
  rating: number;
  quote: string;
  metric?: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Lin",
    role: "Lead Creator & Filmmaker",
    channelOrCompany: "2.1M Subscribers",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&h=200&q=80",
    rating: 5.0,
    quote: "OrcaVX transformed our multi-cam studio podcast into retention gold. Average view duration jumped from 38% to 64% in month one. Their sound design and cut pacing are untouchable.",
    metric: "+26% Retention",
  },
  {
    id: 2,
    name: "Marcus Sterling",
    role: "Head of Production",
    channelOrCompany: "Apex Media Studios",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&h=200&q=80",
    rating: 5.0,
    quote: "We’ve partnered with dozens of post houses, but nobody matches OrcaVX’s turnaround speed. Delivering full 4K episode edits with custom 3D motion graphics under 48 hours is unreal.",
    metric: "<48h Turnaround",
  },
  {
    id: 3,
    name: "Elena Rostova",
    role: "Documentary Director",
    channelOrCompany: "Rostova Films",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&h=200&q=80",
    rating: 5.0,
    quote: "The color grade alone gave our documentary a genuine Hollywood presence. Their team instinctively understands emotional storytelling, narrative arcs, and subtle micro-cuts.",
    metric: "Cinematic Grade",
  },
  {
    id: 4,
    name: "Julian Mercer",
    role: "Tech YouTuber",
    channelOrCompany: "1.4M Subscribers",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&h=200&q=80",
    rating: 5.0,
    quote: "Their Shorts editing team turned our backlog into 35M+ organic views across YouTube and TikTok. The hooks, animated captions, and sound effects drive insane engagement.",
    metric: "35M+ Shorts Views",
  },
  {
    id: 5,
    name: "Chloe Davenport",
    role: "Creative Director",
    channelOrCompany: "Horizon Brands",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&h=200&q=80",
    rating: 5.0,
    quote: "Working with the OrcaVX pod feels like having a senior studio editing room on tap. Zero friction, meticulous attention to detail, and flawless final deliverables every single drop.",
    metric: "100% On-Brief",
  },
  {
    id: 6,
    name: "Devon Reed",
    role: "Agency Founder",
    channelOrCompany: "Velocity Media",
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=200&h=200&q=80",
    rating: 5.0,
    quote: "CTR on our client video ads doubled after OrcaVX redesigned our hooks and thumbnails. They don't just cut video—they engineer high-converting visual assets.",
    metric: "2x Ad CTR",
  },
];

// 4 identical sets for seamless continuous looping
const ALL_TESTIMONIALS = [
  ...TESTIMONIALS,
  ...TESTIMONIALS,
  ...TESTIMONIALS,
  ...TESTIMONIALS,
];

// Right-pointing arrow dot coordinates (centered in 44x44 frame, evenly spaced at 3.1px pitch)
const ARROW_DOTS_RIGHT = [
  // Top wing
  { x: 19.7, y: 12.7 },
  { x: 19.7, y: 15.8 },
  { x: 22.8, y: 15.8 },
  { x: 22.8, y: 18.9 },
  { x: 25.9, y: 18.9 },

  // Center horizontal shaft (6 dots: leftmost to tip)
  { x: 13.5, y: 22.0 },
  { x: 16.6, y: 22.0 },
  { x: 19.7, y: 22.0 },
  { x: 22.8, y: 22.0 },
  { x: 25.9, y: 22.0 },
  { x: 29.0, y: 22.0 },

  // Bottom wing
  { x: 25.9, y: 25.1 },
  { x: 22.8, y: 25.1 },
  { x: 22.8, y: 28.2 },
  { x: 19.7, y: 28.2 },
  { x: 19.7, y: 31.3 },
];

function DottedArrow({ direction }: { direction: "left" | "right" }) {
  const dots =
    direction === "right"
      ? ARROW_DOTS_RIGHT
      : ARROW_DOTS_RIGHT.map((d) => ({ x: 44 - d.x, y: d.y }));

  return (
    <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
      <svg
        width="44"
        height="44"
        viewBox="0 0 44 44"
        className="w-full h-full"
        style={{ shapeRendering: "geometricPrecision" }}
      >
        <defs>
          <linearGradient id={`dot-gradient-${direction}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2D2D43" />
            <stop offset="40%" stopColor="#3B7CE8" />
            <stop offset="100%" stopColor="#4285F4" />
          </linearGradient>
        </defs>

        {dots.map((dot, idx) => (
          <g key={idx}>
            {/* Light bottom bevel highlight */}
            <circle cx={dot.x} cy={dot.y + 0.3} r={1.15} fill="#E8EAEA" />
            {/* Main blue circle with tactile inner shade */}
            <circle cx={dot.x} cy={dot.y} r={1.12} fill={`url(#dot-gradient-${direction})`} />
          </g>
        ))}
      </svg>
    </div>
  );
}

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const trackRef = useRef<HTMLDivElement>(null);
  const xRef = useRef(0);
  const targetXRef = useRef(0);
  const isAnimatingButtonRef = useRef(false);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const initialXRef = useRef(0);
  const activeIndexRef = useRef(0);

  // Slow continuous right-to-left scroll (32px/sec = ~11s per card)
  const SPEED_PX_PER_SEC = 32;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let rafId: number;
    let isVisible = false;
    let lastTime = performance.now();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
          if (isVisible) {
            lastTime = performance.now();
            cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(step);
          }
        });
      },
      { threshold: 0.05, rootMargin: "150px" }
    );

    observer.observe(track);

    const step = (now: number) => {
      if (!isVisible) return;

      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      // 4 identical sets of TESTIMONIALS
      const singleSetWidth = track.scrollWidth / 4;
      const cardStride = singleSetWidth > 0 ? singleSetWidth / TESTIMONIALS.length : 354;

      if (isAnimatingButtonRef.current) {
        const diff = targetXRef.current - xRef.current;
        xRef.current += diff * 0.12;
        if (Math.abs(diff) < 0.5) {
          xRef.current = targetXRef.current;
          isAnimatingButtonRef.current = false;
        }
      } else if (!isHovered && !isDraggingRef.current) {
        // Continuous right-to-left glide: increasing x moves cards leftward
        xRef.current += SPEED_PX_PER_SEC * dt;
        targetXRef.current = xRef.current;
      }

      // Seamless wrap-around
      if (singleSetWidth > 0) {
        while (xRef.current >= singleSetWidth) {
          xRef.current -= singleSetWidth;
          targetXRef.current -= singleSetWidth;
        }
        while (xRef.current < 0) {
          xRef.current += singleSetWidth;
          targetXRef.current += singleSetWidth;
        }

        const rawIdx = Math.round(xRef.current / cardStride);
        const activeIdx = ((rawIdx % TESTIMONIALS.length) + TESTIMONIALS.length) % TESTIMONIALS.length;
        if (activeIdx !== activeIndexRef.current) {
          activeIndexRef.current = activeIdx;
          setActiveIndex(activeIdx);
        }
      }

      track.style.transform = `translate3d(-${xRef.current}px, 0, 0)`;

      rafId = requestAnimationFrame(step);
    };

    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, [isHovered]);

  // Next and previous controls (preserves manual navigation)
  const handleNext = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const singleSetWidth = track.scrollWidth / 4;
    const cardStride = singleSetWidth > 0 ? singleSetWidth / TESTIMONIALS.length : 354;
    targetXRef.current = xRef.current + cardStride;
    isAnimatingButtonRef.current = true;
  }, []);

  const handlePrev = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const singleSetWidth = track.scrollWidth / 4;
    const cardStride = singleSetWidth > 0 ? singleSetWidth / TESTIMONIALS.length : 354;
    targetXRef.current = xRef.current - cardStride;
    isAnimatingButtonRef.current = true;
  }, []);

  const jumpTo = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const singleSetWidth = track.scrollWidth / 4;
    const cardStride = singleSetWidth > 0 ? singleSetWidth / TESTIMONIALS.length : 354;
    const currentIndex = ((Math.round(xRef.current / cardStride) % TESTIMONIALS.length) + TESTIMONIALS.length) % TESTIMONIALS.length;
    let diff = index - currentIndex;
    if (diff > TESTIMONIALS.length / 2) diff -= TESTIMONIALS.length;
    if (diff < -TESTIMONIALS.length / 2) diff += TESTIMONIALS.length;
    targetXRef.current = xRef.current + diff * cardStride;
    isAnimatingButtonRef.current = true;
  }, []);

  // Pointer drag support (works on desktop mouse & mobile touch)
  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    startXRef.current = e.clientX;
    initialXRef.current = xRef.current;
    isAnimatingButtonRef.current = false;
    try {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch {}
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const diff = e.clientX - startXRef.current;
    xRef.current = initialXRef.current - diff;
    targetXRef.current = xRef.current;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {}
  };

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden py-10 sm:py-12 md:py-14 flex flex-col justify-center"
    >
      <div className="relative mx-auto max-w-7xl px-6 w-full">
        {/* Section Header */}
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            Trusted by <span className="text-stroke-gilroy font-gilroy">100+</span> World-Class Creators
          </h2>

          <p className="mx-auto mt-2 sm:mt-2.5 max-w-xl text-xs sm:text-sm text-[#BAE6FD] leading-relaxed">
            See how OrcaVX transforms raw footage into high-retention stories, viral shorts, and flawless Hollywood-grade color.
          </p>
        </div>

        {/* Carousel Viewport (Hover stops scroll, slow auto right-to-left) */}
        <div
          className="relative w-full max-w-6xl mx-auto overflow-hidden px-2 sm:px-4 cursor-grab active:cursor-grabbing select-none"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{ touchAction: "pan-y" }}
        >
          {/* Smooth Continuous Moving Track */}
          <div
            ref={trackRef}
            className="flex items-center gap-5 sm:gap-6 py-4 will-change-transform"
            style={{ width: "max-content" }}
          >
            {ALL_TESTIMONIALS.map((item, index) => (
              <div
                key={`${item.id}-${index}`}
                className="w-[280px] sm:w-[310px] md:w-[330px] shrink-0"
              >
                {/* Outer Frame */}
                <div className="p-2 rounded-[20px] bg-[#EAF3FB]/90 backdrop-blur-md border border-[#A5CEF0] shadow-[0_15px_35px_rgba(16,54,125,0.1)] transition-all duration-300 hover:border-[#10367D]/60">
                  {/* Inner Card (Square with very small corner radius, sunlit water light surface) */}
                  <div className="relative aspect-square w-full rounded-xl bg-[#F5FAFF] text-[#081D42] p-5 sm:p-5.5 flex flex-col justify-between shadow-xs border border-[#CDE3F7] overflow-hidden">
                    {/* Subtle quote watermark accent */}
                    <Quote className="pointer-events-none absolute right-3 top-3 h-12 w-12 text-[#10367D]/[0.05]" />

                    {/* Top: 5 Stars + Metric / Score */}
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-1 text-amber-500">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                          ))}
                          <span className="ml-1 text-[11px] font-bold text-slate-700">
                            {item.rating.toFixed(1)}
                          </span>
                        </div>

                        {item.metric && (
                          <span className="rounded-md bg-[#10367D]/[0.08] px-2 py-0.5 text-[10px] font-semibold tracking-wide text-[#10367D]">
                            {item.metric}
                          </span>
                        )}
                      </div>

                      {/* Middle: Review Quote praising OrcaVX */}
                      <p className="text-[12.5px] sm:text-[13px] leading-relaxed text-[#081D42] font-medium line-clamp-4">
                        "{item.quote}"
                      </p>
                    </div>

                    {/* Bottom: Author info (Avatar, Name, Role) - No line / separator */}
                    <div className="mt-2.5 flex items-center gap-2.5 pt-1">
                      <img
                        src={item.avatar}
                        alt={item.name}
                        loading="lazy"
                        className="h-9 w-9 rounded-full object-cover border border-[#A5CEF0] shadow-xs shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <h4 className="font-display text-xs sm:text-[13px] font-bold text-[#081D42] truncate">
                          {item.name}
                        </h4>
                        <p className="text-[11px] text-[#244B7A] truncate">
                          {item.role} · <span className="text-[#10367D] font-semibold">{item.channelOrCompany}</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Navigation & Indicator (Figma Frame 2147225633 & Frame 2147225621) */}
        <div className="mt-5 sm:mt-6 flex flex-col items-center justify-center gap-4">
          {/* Pagination Capsule Pills (Frame 2147225633) */}
          <div
            className="flex flex-row items-center justify-center"
            style={{ gap: "7px", height: "8.65px" }}
          >
            {TESTIMONIALS.map((_, i) => {
              const isActive = i === activeIndex;

              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => jumpTo(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className="relative p-0 border-none bg-transparent cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95"
                  style={{ width: "27.84px", height: "8.65px" }}
                >
                  {/* Frame 2147225623: White base underlay */}
                  <span
                    className="absolute left-0"
                    style={{
                      width: "28px",
                      height: "7.87px",
                      top: "0.79px",
                      backgroundColor: "#FFFFFF",
                      borderRadius: "4.7191px",
                    }}
                  />
                  {/* Frame 2147225622: Capsule pill with Figma inset shadow */}
                  <span
                    className="absolute left-0 top-0 transition-colors duration-300"
                    style={{
                      width: "27.84px",
                      height: "7.87px",
                      backgroundColor: isActive ? "#10367D" : "#E2EFF9",
                      boxShadow: isActive
                        ? "inset 0px 1.25843px 2.83146px rgba(0, 0, 0, 0.25)"
                        : "inset 0px 1.25843px 2.98876px rgba(0, 0, 0, 0.15)",
                      borderRadius: "4.7191px",
                    }}
                  />
                </button>
              );
            })}
          </div>

          {/* Left and Right Navigation Buttons (Frame 2147225621) */}
          <div
            className="flex flex-row items-center justify-center"
            style={{
              gap: "28px",
              width: "116px",
              height: "44.16px",
            }}
          >
            {/* Frame 2147225616: Left Button */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="relative transition-colors duration-200 cursor-pointer active:scale-95 hover:border-[#10367D]"
              style={{
                boxSizing: "border-box",
                width: "44px",
                height: "44.16px",
                backgroundColor: "#F5FAFF",
                border: "0.64px solid #10367D",
                borderRadius: "5px",
              }}
            >
              <DottedArrow direction="left" />
            </button>

            {/* Frame 2147225617: Right Button */}
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="relative transition-colors duration-200 cursor-pointer active:scale-95 hover:border-[#10367D]"
              style={{
                boxSizing: "border-box",
                width: "44px",
                height: "44.16px",
                backgroundColor: "#F5FAFF",
                border: "0.64px solid #10367D",
                borderRadius: "5px",
              }}
            >
              <DottedArrow direction="right" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
