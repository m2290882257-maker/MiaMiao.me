"use client";

import { CSSProperties, useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { aboutBiography, aboutReports } from "@/content/about-content";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function UpRightIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

function RollingWord({ word }: { word: string }) {
  return (
    <span className="aboutReportRolling" aria-hidden="true">
      {["current", "next"].map((row) => (
        <span className={`aboutReportRollingRow aboutReportRollingRow-${row}`} key={row}>
          {Array.from(word).map((letter, index) => (
            <span
              className="aboutReportRollingLetter"
              style={{ "--report-letter-index": index } as CSSProperties}
              key={`${row}-${index}`}
            >
              {letter}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}

export function AboutContent() {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const bioTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".aboutBioCard",
        start: "top 88%",
        once: true,
      },
      defaults: { ease: "power4.out" },
    });

    bioTimeline
      .from(".aboutBioCard", { opacity: 0, y: 72, skewY: -3.5, duration: 1.05 })
      .from(".aboutBioMedia", { opacity: 0, scale: .94, duration: .85 }, .18)
      .from(".aboutBioParagraph", { opacity: 0, y: 28, duration: .72, stagger: .075 }, .24);

    gsap.from(".aboutReportsHead", {
      scrollTrigger: { trigger: ".aboutReports", start: "top 88%", once: true },
      opacity: 0,
      y: 64,
      skewY: -4,
      duration: .9,
      ease: "power4.out",
    });

    ScrollTrigger.batch(".aboutReportRow", {
      start: "top 92%",
      once: true,
      interval: .08,
      batchMax: 4,
      onEnter: (rows) => gsap.fromTo(rows,
        { opacity: 0, y: 78, skewY: -5 },
        { opacity: 1, y: 0, skewY: 0, duration: .9, stagger: .085, ease: "power4.out", overwrite: true },
      ),
    });
  }, { scope: rootRef });

  return (
    <div className="aboutContentRoot" ref={rootRef}>
      <section className="aboutBio" aria-label="About Mia Miao">
        <div className="aboutBioCard">
          <div className="aboutBioMedia">
            <Image
              className="aboutBioImage"
              src="/about/mia-portrait.jpg"
              alt="Mia Miao standing in front of a mountain landscape"
              fill
              sizes="(max-width: 700px) calc(100vw - 72px), 28vw"
            />
          </div>

          <div className="aboutBioPanel">
            {aboutBiography.map((paragraph, index) => (
              <p className={`aboutBioParagraph${paragraph === "Away from the screen:" ? " aboutBioParagraph-label" : ""}`} key={`${paragraph}-${index}`}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="aboutReports" id="reports" aria-labelledby="about-reports-title">
        <div className="aboutReportsHead">
          <h2 id="about-reports-title">Reports</h2>
        </div>

        <div className="aboutReportsRows">
          {aboutReports.map((report) => (
            <a className="aboutReportRow" href={report.href} key={`${report.year}-${report.title}`}>
              <time className="aboutReportYear">{report.year}</time>
              <span className="aboutReportTitle">{report.title}</span>
              <span className="aboutReportSource">{report.source}</span>
              <span className="aboutReportCta" aria-hidden="true">
                <span className="aboutReportPill"><RollingWord word="Read" /></span>
                <span className="aboutReportBridge" />
                <span className="aboutReportDisc"><UpRightIcon /></span>
              </span>
              <span className="srOnly">Read {report.title}</span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
