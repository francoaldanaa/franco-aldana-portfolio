"use client";

import { Maximize2, Pause, Play } from "lucide-react";
import { useReducedMotion } from "motion/react";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import type { ProjectVideo } from "@/config/projects";

type Props = {
  videos: ProjectVideo[];
  accent: string;
  className?: string;
  /** Slightly smaller phone frame so project sections fit without scrolling. */
  compact?: boolean;
};

export function IPhoneVideoShowcase({
  videos,
  accent,
  className,
  compact = false,
}: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = videos[activeIndex] ?? videos[0];
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const [inView, setInView] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [missing, setMissing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const frameRef = useRef<HTMLDivElement>(null);
  const scrubberId = useId();

  useEffect(() => {
    setMissing(false);
    setProgress(0);
    setDuration(0);
  }, [active?.id]);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry?.isIntersecting ?? false),
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v || !active) return;

    if (reduce || !inView) {
      v.pause();
      setPlaying(false);
      return;
    }

    void v
      .play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false));
  }, [inView, reduce, active?.src]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    const onTime = () => {
      setProgress(v.currentTime);
      if (v.duration && Number.isFinite(v.duration)) {
        setDuration(v.duration);
      }
    };
    const onMeta = () => {
      if (v.duration && Number.isFinite(v.duration)) {
        setDuration(v.duration);
      }
    };

    v.addEventListener("timeupdate", onTime);
    v.addEventListener("loadedmetadata", onMeta);
    return () => {
      v.removeEventListener("timeupdate", onTime);
      v.removeEventListener("loadedmetadata", onMeta);
    };
  }, [active?.id]);

  const togglePlay = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play().then(() => setPlaying(true));
    } else {
      v.pause();
      setPlaying(false);
    }
  }, []);

  const openFullscreen = useCallback(async () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.requestFullscreen) {
      await v.requestFullscreen();
    } else {
      const anyVideo = v as HTMLVideoElement & {
        webkitEnterFullscreen?: () => void;
      };
      anyVideo.webkitEnterFullscreen?.();
    }
  }, []);

  const seek = useCallback((ratio: number) => {
    const v = videoRef.current;
    if (!v || !v.duration || !Number.isFinite(v.duration)) return;
    const next = Math.min(1, Math.max(0, ratio)) * v.duration;
    v.currentTime = next;
    setProgress(next);
  }, []);

  if (!active) return null;

  return (
    <div className={className}>
      {videos.length > 1 && (
        <div className="mb-4 flex flex-wrap gap-2">
          {videos.map((video, index) => (
            <button
              key={video.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="rounded-full border px-3 py-1 text-xs transition-colors"
              style={{
                borderColor:
                  index === activeIndex ? accent : "var(--rule-inner)",
                color:
                  index === activeIndex
                    ? "var(--ink-primary)"
                    : "var(--ink-muted)",
                background:
                  index === activeIndex ? "var(--tag-bg)" : "transparent",
              }}
            >
              {video.label}
            </button>
          ))}
        </div>
      )}

      <div ref={frameRef}>
        <DeviceFrame accent={accent} compact={compact}>
          <div className="relative h-full w-full bg-[#111]">
            {missing ? (
              <div className="flex h-full flex-col items-center justify-center gap-2 px-6 text-center text-xs text-[var(--ink-caption)]">
                <p>Video not found</p>
                <p className="font-mono text-[10px] opacity-70">
                  {active.sourceFile}
                </p>
              </div>
            ) : (
              <video
                ref={videoRef}
                className="h-full w-full object-contain"
                src={active.src}
                poster={active.poster}
                muted
                playsInline
                loop
                preload="metadata"
                onError={() => setMissing(true)}
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
              />
            )}
          </div>
        </DeviceFrame>
      </div>

      {!missing && (
        <VideoControls
          accent={accent}
          playing={playing}
          progress={progress}
          duration={duration}
          scrubberId={scrubberId}
          compact={compact}
          onTogglePlay={togglePlay}
          onFullscreen={() => void openFullscreen()}
          onSeek={seek}
        />
      )}
    </div>
  );
}

function DeviceFrame({
  children,
  accent,
  compact,
}: {
  children: React.ReactNode;
  accent: string;
  compact?: boolean;
}) {
  const maxWidth = compact ? 260 : 320;
  // Fixed px glow — avoids % sizing and CSS filter blur, which both shift
  // visually while parent opacity/transform animations settle.
  const glowWidth = compact ? 460 : 560;
  const glowHeight = compact ? 640 : 760;
  return (
    <div
      className="relative mx-auto w-[min(100%,180px)] overflow-visible px-3 py-4 sm:w-full sm:px-8 sm:py-10"
      style={{ maxWidth: `min(100%, ${maxWidth + 64}px)` }}
    >
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 hidden -translate-x-1/2 -translate-y-1/2 sm:block"
        style={{
          width: glowWidth,
          height: glowHeight,
          background: `radial-gradient(ellipse at center, color-mix(in srgb, ${accent} 52%, transparent) 0%, color-mix(in srgb, ${accent} 24%, transparent) 38%, color-mix(in srgb, ${accent} 8%, transparent) 62%, transparent 78%)`,
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[120%] w-[130%] -translate-x-1/2 -translate-y-1/2 sm:hidden"
        style={{
          background: `radial-gradient(ellipse at center, color-mix(in srgb, ${accent} 48%, transparent) 0%, color-mix(in srgb, ${accent} 18%, transparent) 45%, transparent 72%)`,
        }}
        aria-hidden
      />
      <div
        className="relative rounded-[2.75rem] border border-[var(--phone-rim)] bg-[var(--phone-body)] p-2"
        style={{
          boxShadow: `0 32px 72px -14px color-mix(in srgb, ${accent} 40%, transparent)`,
        }}
      >
        <div className="relative overflow-hidden rounded-[2.25rem] bg-black">
          <div className="pointer-events-none absolute left-1/2 top-2 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-black" />
          <div className="aspect-[9/19.5] w-full">{children}</div>
        </div>
      </div>
    </div>
  );
}

function VideoControls({
  accent,
  playing,
  progress,
  duration,
  scrubberId,
  compact,
  onTogglePlay,
  onFullscreen,
  onSeek,
}: {
  accent: string;
  playing: boolean;
  progress: number;
  duration: number;
  scrubberId: string;
  compact?: boolean;
  onTogglePlay: () => void;
  onFullscreen: () => void;
  onSeek: (ratio: number) => void;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const ratio = duration > 0 ? progress / duration : 0;

  const ratioFromPointer = (clientX: number) => {
    const track = trackRef.current;
    if (!track) return 0;
    const rect = track.getBoundingClientRect();
    return (clientX - rect.left) / rect.width;
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    onSeek(ratioFromPointer(event.clientX));
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    onSeek(ratioFromPointer(event.clientX));
  };

  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    dragging.current = false;
    event.currentTarget.releasePointerCapture(event.pointerId);
  };

  const maxWidth = compact ? 260 : 320;

  return (
    <div
      className="mx-auto mt-4 flex w-full items-center gap-3"
      style={{ maxWidth: `min(100%, ${maxWidth}px)` }}
    >
      <button
        type="button"
        onClick={onTogglePlay}
        className="flex size-9 shrink-0 items-center justify-center rounded-full border border-[var(--rule-inner)] bg-[var(--tag-bg)] text-[var(--ink-primary)] transition hover:border-[var(--ink-primary)]"
        aria-label={playing ? "Pause" : "Play"}
      >
        {playing ? (
          <Pause className="size-3.5" />
        ) : (
          <Play className="size-3.5" />
        )}
      </button>

      <div className="min-w-0 flex-1">
        <div
          ref={trackRef}
          id={scrubberId}
          role="slider"
          aria-label="Seek"
          aria-valuemin={0}
          aria-valuemax={Math.round(duration) || 0}
          aria-valuenow={Math.round(progress)}
          tabIndex={0}
          className="group relative flex h-8 cursor-pointer items-center"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onKeyDown={(event) => {
            if (!duration) return;
            if (event.key === "ArrowRight") {
              onSeek(Math.min(1, ratio + 0.05));
            }
            if (event.key === "ArrowLeft") {
              onSeek(Math.max(0, ratio - 0.05));
            }
          }}
        >
          <div className="h-1 w-full overflow-hidden rounded-full bg-[var(--rule-inner)]">
            <div
              className="h-full rounded-full transition-[width] duration-75"
              style={{
                width: `${ratio * 100}%`,
                backgroundColor: accent,
              }}
            />
          </div>
          <div
            className="pointer-events-none absolute top-1/2 size-3 -translate-y-1/2 rounded-full bg-[var(--ink-primary)] opacity-0 shadow transition group-hover:opacity-100 group-focus-within:opacity-100"
            style={{ left: `calc(${ratio * 100}% - 6px)` }}
          />
        </div>
      </div>

      <button
        type="button"
        onClick={onFullscreen}
        className="flex size-9 shrink-0 items-center justify-center rounded-full border border-[var(--rule-inner)] bg-[var(--tag-bg)] text-[var(--ink-primary)] transition hover:border-[var(--ink-primary)]"
        aria-label="Fullscreen"
      >
        <Maximize2 className="size-3.5" />
      </button>
    </div>
  );
}
