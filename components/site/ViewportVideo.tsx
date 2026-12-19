"use client";

import { type CSSProperties, useEffect, useRef } from "react";

export function ViewportVideo({
  src,
  className,
  ariaLabel,
  controls,
  style,
  threshold = 0.2,
}: {
  src: string;
  className?: string;
  ariaLabel?: string;
  controls?: boolean;
  style?: CSSProperties;
  threshold?: number;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;

    const syncPlayback = () => {
      if (!visible || reducedMotion.matches || document.visibilityState === "hidden") {
        video.pause();
        return;
      }
      void video.play().catch(() => undefined);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= threshold;
      syncPlayback();
    }, { threshold: [0, threshold, 1] });

    observer.observe(video);
    reducedMotion.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
      video.pause();
    };
  }, [src, threshold]);

  return <video ref={ref} className={className} src={src} aria-label={ariaLabel} controls={controls} muted loop playsInline preload="metadata" style={style} />;
}
