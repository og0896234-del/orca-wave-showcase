import React, { useRef, useState, useEffect, useCallback } from "react";

/*
  HeroDashboard: High-Fidelity Video Editor Doodle
  - Outer Frame: bg #EFEFEF, border 1.5px solid #90CDF4, radius 22px, cyan outer glow
  - Top Left: 3 circular sky-blue dots #50C5FF (size 8px, gap 6px)
  - Blue Screen: linear-gradient(108deg, #5B9DC5 0%, #1F608E 42%, #255BA8 72%, #184494 100%), radius 14px
  - Inner Screen Canvas: Embedded HTML5 Video playing at 2x speed from "Video Hero Section" (/hero-video.mp4)
    - Auto-plays at 2.0x playback rate when scrolled into view
    - Pauses when scrolled out of view
    - Interactive play/stop toggle button on bottom bar & click-to-toggle on video
  - Bottom Bar:
    - Left button: Play / Stop button (#ADD3F6 with border #7FAEDB)
    - Right track: #F1F5F9 with border #ADD3F6 containing two empty light-blue pills (#DCEEFC with #3B82F6 border)
*/

interface HeroDashboardProps {
  className?: string;
  videoSrc?: string;
  isPlaying?: boolean;
  onTogglePlay?: () => void;
}

export function HeroDashboard({
  className = "",
  videoSrc = "/hero-video.mp4",
  isPlaying: externalIsPlaying,
  onTogglePlay: externalTogglePlay,
}: HeroDashboardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPausedRef = useRef(false);
  const [internalIsPlaying, setInternalIsPlaying] = useState(false);
  const isPlaying = externalIsPlaying !== undefined ? externalIsPlaying : internalIsPlaying;

  // Maintain smooth natural 1.0x playback speed
  const setPlaybackSpeed = useCallback(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 1.0;
    }
  }, []);

  // Play video with standard speed
  const playVideo = useCallback(() => {
    if (!videoRef.current) return;
    videoRef.current.playbackRate = 1.0;
    const playPromise = videoRef.current.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setInternalIsPlaying(true);
          setPlaybackSpeed();
        })
        .catch(() => {
          // Autoplay policy fallback
          setInternalIsPlaying(false);
        });
    }
  }, [setPlaybackSpeed]);

  // Pause/stop video
  const pauseVideo = useCallback(() => {
    if (!videoRef.current) return;
    videoRef.current.pause();
    setInternalIsPlaying(false);
  }, []);

  // Toggle play / stop on button click or video click
  const togglePlay = useCallback(() => {
    if (externalTogglePlay) {
      externalTogglePlay();
    }
    if (isPlaying) {
      userPausedRef.current = true;
      pauseVideo();
    } else {
      userPausedRef.current = false;
      playVideo();
    }
  }, [externalTogglePlay, isPlaying, pauseVideo, playVideo]);

  // IntersectionObserver: auto-play at 2x when scrolled to, pause when scrolled away
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Only auto-play if user didn't manually hit stop
            if (!userPausedRef.current) {
              playVideo();
            }
          } else {
            // When scrolled out of view, pause to preserve resources
            pauseVideo();
          }
        });
      },
      {
        threshold: 0.25,
      }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, [playVideo, pauseVideo]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full select-none ${className}`}
    >
      {/* ── Outer Window Frame (Clean Desktop Aspect Ratio: 1024 / 640) ── */}
      <div
        style={{
          position: "relative",
          width: "100%",
          aspectRatio: "1024 / 640",
          background: "#EFEFEF",
          border: "1px solid #90CDF4",
          borderRadius: "16px",
          boxShadow:
            "0 16px 36px -8px rgba(7, 22, 48, 0.35), 0 0 0 1px rgba(144, 205, 244, 0.2)",
          overflow: "hidden",
        }}
      >
        {/* ── Top Left Three Sky-Blue Dots ── */}
        <div
          style={{
            position: "absolute",
            left: "2.8%",
            top: "4.2%",
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: "6px",
            zIndex: 10,
          }}
        >
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#50C5FF",
                flexShrink: 0,
              }}
            />
          ))}
        </div>

        {/* ── Main Viewport Blue Gradient Housing ── */}
        <div
          style={{
            position: "absolute",
            left: "1.2%",
            right: "1.2%",
            top: "7.0%",
            height: "78.6%",
            background:
              "linear-gradient(108deg, #5B9DC5 0%, #1F608E 42%, #255BA8 72%, #184494 100%)",
            borderRadius: "14px",
            overflow: "hidden",
          }}
        >
          {/* ── Inner Screen Video Canvas (Cinematic Wide Aspect, Plays at 2x speed) ── */}
          <div
            onClick={togglePlay}
            style={{
              position: "absolute",
              left: "7.5%",
              right: "7.5%",
              top: "7.5%",
              bottom: "7.5%",
              background: "#081A36",
              borderRadius: "12px",
              boxShadow: "0 6px 20px rgba(0, 0, 0, 0.15)",
              overflow: "hidden",
              cursor: "pointer",
            }}
            title={isPlaying ? "Click to pause video" : "Click to play video"}
          >
            <video
              ref={videoRef}
              poster="/hero-video-poster.webp"
              muted
              loop
              playsInline
              preload="metadata"
              disablePictureInPicture
              onLoadedMetadata={setPlaybackSpeed}
              onPlay={setPlaybackSpeed}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            >
              <source src="/hero-video-optimized.webm" type="video/webm" />
              <source src="/hero-video-optimized.mp4" type="video/mp4" />
              <source src={videoSrc} type="video/mp4" />
            </video>

            {/* Subtle play overlay indicator when paused */}
            {!isPlaying && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "rgba(8, 26, 54, 0.35)",
                  transition: "opacity 0.2s ease",
                }}
              >
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "50%",
                    background: "rgba(16, 54, 125, 0.85)",
                    border: "1.5px solid #38BDF8",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 4px 16px rgba(0, 0, 0, 0.35)",
                  }}
                >
                  <div
                    style={{
                      width: 0,
                      height: 0,
                      borderTop: "7px solid transparent",
                      borderBottom: "7px solid transparent",
                      borderLeft: "12px solid #FFFFFF",
                      marginLeft: "3px",
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ── Bottom Controls Bar ── */}
        <div
          style={{
            position: "absolute",
            left: "1.8%",
            right: "1.8%",
            bottom: "3.2%",
            height: "7.4%",
            display: "flex",
            alignItems: "center",
            gap: "1.2%",
            zIndex: 10,
          }}
        >
          {/* Left: Play / Stop Button */}
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Stop" : "Play"}
            title={isPlaying ? "Stop Video" : "Play Video (2x Speed)"}
            style={{
              height: "100%",
              aspectRatio: "1 / 1",
              background: "#ADD3F6",
              border: "1px solid #7FAEDB",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 0,
              flexShrink: 0,
              cursor: "pointer",
              transition: "background 0.15s ease",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLButtonElement).style.background = "#98C8F4")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLButtonElement).style.background = "#ADD3F6")
            }
          >
            {isPlaying ? (
              /* Pause / Stop icon: ❚❚ (two dark blue vertical bars) */
              <div style={{ display: "flex", gap: "3px", alignItems: "center" }}>
                <div
                  style={{
                    width: "2.5px",
                    height: "11px",
                    background: "#0A376B",
                    borderRadius: "1px",
                  }}
                />
                <div
                  style={{
                    width: "2.5px",
                    height: "11px",
                    background: "#0A376B",
                    borderRadius: "1px",
                  }}
                />
              </div>
            ) : (
              /* Play icon triangle ▶ */
              <div
                style={{
                  width: 0,
                  height: 0,
                  borderTop: "5px solid transparent",
                  borderBottom: "5px solid transparent",
                  borderLeft: "9px solid #0A376B",
                  marginLeft: "2px",
                }}
              />
            )}
          </button>

          {/* Right: Timeline Track Frame */}
          <div
            style={{
              flex: 1,
              height: "100%",
              background: "#F1F5F9",
              border: "1px solid #ADD3F6",
              borderRadius: "8px",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Pill 1 (Left Pill) */}
            <div
              style={{
                boxSizing: "border-box",
                position: "absolute",
                left: "5.2%",
                width: "24.5%",
                top: "4px",
                bottom: "4px",
                background: "#DCEEFC",
                border: "1px solid #3B82F6",
                borderRadius: "6px",
              }}
            />

            {/* Pill 2 (Right Pill) */}
            <div
              style={{
                boxSizing: "border-box",
                position: "absolute",
                left: "55.0%",
                width: "30.5%",
                top: "4px",
                bottom: "4px",
                background: "#DCEEFC",
                border: "1px solid #3B82F6",
                borderRadius: "6px",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
