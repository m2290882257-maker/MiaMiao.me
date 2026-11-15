"use client";

import { useEffect, useRef, useState } from "react";

export function ViewportVideo({ src }: { src?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [videoSrc, setVideoSrc] = useState(src ?? "");
  const [motionAllowed, setMotionAllowed] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotionAllowed(!query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (src || !motionAllowed || videoSrc || typeof MediaRecorder === "undefined") return;
    const canvas = document.createElement("canvas");
    canvas.width = 960;
    canvas.height = 540;
    const context = canvas.getContext("2d");
    if (!context || typeof canvas.captureStream !== "function") return;

    const stream = canvas.captureStream(24);
    const preferred = ["video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"].find((type) => MediaRecorder.isTypeSupported(type));
    const recorder = new MediaRecorder(stream, preferred ? { mimeType: preferred } : undefined);
    const chunks: Blob[] = [];
    let animationFrame = 0;
    let cancelled = false;
    const start = performance.now();

    const draw = (now: number) => {
      const progress = ((now - start) / 2600) % 1;
      const gradient = context.createLinearGradient(0, 0, canvas.width, canvas.height);
      gradient.addColorStop(0, "#111214");
      gradient.addColorStop(.55, "#4c35f2");
      gradient.addColorStop(1, "#ff875f");
      context.fillStyle = gradient;
      context.fillRect(0, 0, canvas.width, canvas.height);

      context.save();
      context.translate(canvas.width / 2, canvas.height / 2);
      context.rotate(progress * Math.PI * 2);
      context.strokeStyle = "rgba(255,255,255,.78)";
      context.lineWidth = 5;
      for (let index = 0; index < 5; index += 1) {
        const radius = 72 + index * 58 + Math.sin(progress * Math.PI * 2 + index) * 18;
        context.beginPath();
        context.ellipse(0, 0, radius * 1.55, radius, index * .24, 0, Math.PI * 2);
        context.stroke();
      }
      context.restore();

      context.fillStyle = "rgba(255,255,255,.92)";
      context.font = "300 54px Arial";
      context.fillText("MOTION WITH A REASON", 48, 82);
      context.font = "500 20px monospace";
      context.fillText(`VIEWPORT STUDY / ${String(Math.floor(progress * 99)).padStart(2, "0")}`, 52, 492);
      animationFrame = window.requestAnimationFrame(draw);
    };

    recorder.addEventListener("dataavailable", (event) => { if (event.data.size) chunks.push(event.data); });
    recorder.addEventListener("stop", () => {
      window.cancelAnimationFrame(animationFrame);
      stream.getTracks().forEach((track) => track.stop());
      if (cancelled || !chunks.length) return;
      setVideoSrc(URL.createObjectURL(new Blob(chunks, { type: preferred ?? "video/webm" })));
    });
    recorder.start();
    animationFrame = window.requestAnimationFrame(draw);
    const stopTimer = window.setTimeout(() => { if (recorder.state !== "inactive") recorder.stop(); }, 2700);

    return () => {
      cancelled = true;
      window.clearTimeout(stopTimer);
      window.cancelAnimationFrame(animationFrame);
      if (recorder.state !== "inactive") recorder.stop();
      stream.getTracks().forEach((track) => track.stop());
    };
  }, [motionAllowed, src, videoSrc]);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const video = videoRef.current;
    if (!wrapper || !video || !videoSrc || !motionAllowed) return;
    const observer = new IntersectionObserver(([entry]) => {
      wrapper.dataset.playState = entry.isIntersecting ? "playing" : "paused";
      if (entry.isIntersecting) void video.play().catch(() => undefined);
      else video.pause();
    }, { threshold: .42 });
    observer.observe(wrapper);
    return () => { observer.disconnect(); video.pause(); };
  }, [motionAllowed, videoSrc]);

  useEffect(() => () => {
    if (!src && videoSrc.startsWith("blob:")) URL.revokeObjectURL(videoSrc);
  }, [src, videoSrc]);

  return (
    <section className="viewportVideoSection" aria-labelledby="viewport-video-title">
      <div className="viewportVideoIntro">
        <p className="overline">Viewport-managed media</p>
        <h2 id="viewport-video-title">Motion only when<br />it matters.</h2>
        <p>This placeholder video is generated locally, plays only while visible and pauses when it leaves the viewport.</p>
      </div>
      <div className="viewportVideoFrame" ref={wrapperRef} data-play-state={motionAllowed ? "loading" : "reduced"}>
        {motionAllowed && videoSrc ? (
          <video ref={videoRef} src={videoSrc} muted loop playsInline preload="metadata" aria-label="Generated motion study" />
        ) : <div className="viewportVideoFallback"><span>MOTION / PAUSED</span></div>}
        <span className="videoState"><i /> <b className="playLabel">Viewport playback</b></span>
      </div>
    </section>
  );
}
