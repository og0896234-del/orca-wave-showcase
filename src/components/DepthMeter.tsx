import { useState, useEffect, useRef, useCallback } from "react";

export function DepthMeter() {
  const [scrollY, setScrollY] = useState(0);
  const [maxScrollY, setMaxScrollY] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      setMaxScrollY(Math.max(1, document.documentElement.scrollHeight - window.innerHeight));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const progress = Math.max(0, Math.min(100, (scrollY / Math.max(1, maxScrollY)) * 100));
  const depthMeters = Math.round(scrollY / 10);
  const isOverDark = scrollY > 260;

  const scrollToRatio = useCallback((ratio: number, smooth = false) => {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    window.scrollTo({
      top: ratio * max,
      behavior: smooth ? "smooth" : "auto",
    });
  }, []);

  const getRatioFromPointer = (clientY: number) => {
    const track = trackRef.current;
    if (!track) return 0;
    const rect = track.getBoundingClientRect();
    const relativeY = clientY - rect.top;
    return Math.max(0, Math.min(1, relativeY / rect.height));
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    e.preventDefault();
    isDraggingRef.current = true;
    setIsDragging(true);

    try {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch {}

    const ratio = getRatioFromPointer(e.clientY);
    scrollToRatio(ratio, false);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const ratio = getRatioFromPointer(e.clientY);
    scrollToRatio(ratio, false);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDragging(false);

    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {}
  };

  return (
    <aside
      aria-label="Ocean Depth Meter and Scrubber"
      className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 text-[10px] uppercase tracking-[0.3em] select-none md:flex"
    >
      {/* "DEPTH" label: deep navy over sunlit hero, ice-cyan over deep ocean & footer */}
      <span
        className={`font-extrabold tracking-[0.32em] transition-colors duration-300 ${
          isOverDark ? "text-[#BAE6FD]" : "text-[#0B244D]"
        }`}
      >
        Depth
      </span>

      {/* Interactive Track Container (Hit area for easy clicking & dragging) */}
      <div
        ref={trackRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="group relative h-44 w-7 flex justify-center items-center cursor-pointer hover:cursor-grab active:cursor-grabbing"
        title="Click or drag to scrub page depth"
      >
        {/* Track Line: flat high-contrast baseline without glow */}
        <div
          className={`relative h-full w-[2px] rounded-full transition-colors duration-300 ${
            isOverDark
              ? "bg-[#BAE6FD]/25 group-hover:bg-[#BAE6FD]/45"
              : "bg-[#0B244D]/30 group-hover:bg-[#0B244D]/55"
          }`}
        >
          {/* Active Trail */}
          <div
            className={`absolute top-0 left-0 w-full rounded-full transition-colors duration-300 ${
              isOverDark ? "bg-[#38BDF8]" : "bg-[#0B244D]"
            }`}
            style={{ height: `${progress}%` }}
          />

          {/* Scrubber Circular Dot: flat high-contrast node without glow */}
          <div
            className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] transition-[transform,colors] duration-150 ${
              isOverDark
                ? "bg-[#38BDF8] border-[#051228]"
                : "bg-[#0B244D] border-white"
            } ${isDragging ? "scale-125 cursor-grabbing" : "group-hover:scale-125"}`}
            style={{
              top: `${progress}%`,
              width: "10px",
              height: "10px",
            }}
          />
        </div>
      </div>

      {/* Depth reading (e.g. 0m) */}
      <span
        className={`font-display font-bold text-[11px] tracking-normal transition-colors duration-300 ${
          isOverDark ? "text-[#BAE6FD]" : "text-[#0B244D]"
        }`}
      >
        {depthMeters}m
      </span>
    </aside>
  );
}

