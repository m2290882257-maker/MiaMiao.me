"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  landscapeAwards,
  portraitAwards,
  type AwardItem,
} from "@/content/awards";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function AwardCard({
  item,
  orientation,
}: {
  item: AwardItem;
  orientation: "portrait" | "landscape";
}) {
  const landscape = orientation === "landscape";

  return (
    <article
      className={`awardCard awardCard-${orientation}`}
      id={`award-${item.id}`}
    >
      <div className={`awardMedia awardMedia-${orientation}`}>
        <Image
          src={item.image.src}
          alt={item.image.alt}
          fill
          sizes={landscape
            ? "(max-width: 540px) 100vw, (max-width: 900px) 50vw, 25vw"
            : "(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 14vw"}
        />
      </div>
      <div className="awardCopy">
        <h3>{item.competition.en}</h3>
        <p>{item.award.en}</p>
        <time dateTime={item.date}>{item.year}</time>
      </div>
    </article>
  );
}

export function AwardsGrid() {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cards = gsap.utils.toArray<HTMLElement>(".awardCard", root);
    gsap.set(cards, {
      y: 80,
      skewY: -6,
      opacity: 0,
      transformOrigin: "50% 0%",
    });

    const triggers = ScrollTrigger.batch(cards, {
      start: "top 92%",
      interval: 0.1,
      onEnter: (batch) => {
        gsap.to(batch, {
          y: 0,
          skewY: 0,
          duration: 1.2,
          ease: "expo.out",
          stagger: 0.08,
          overwrite: "auto",
        });
        gsap.to(batch, {
          opacity: 1,
          duration: 0.6,
          ease: "power2.out",
          stagger: 0.08,
          overwrite: "auto",
        });
      },
      onLeaveBack: (batch) => {
        gsap.to(batch, {
          y: 80,
          skewY: -6,
          duration: 1.2,
          ease: "expo.in",
          stagger: { each: 0.08, from: "end" },
          overwrite: "auto",
        });
        gsap.to(batch, {
          opacity: 0,
          duration: 0.6,
          delay: 0.6,
          ease: "power2.in",
          stagger: { each: 0.08, from: "end" },
          overwrite: "auto",
        });
      },
    });

    return () => {
      triggers.forEach((trigger) => trigger.kill());
      gsap.killTweensOf(cards);
      gsap.set(cards, { clearProps: "transform,opacity,transformOrigin" });
    };
  }, { scope: rootRef });

  return (
    <div className="awardsArchive" ref={rootRef} aria-label="Awards archive">
      <div className="awardsGrid awardsGrid-portrait" aria-label="Portrait certificates">
        {portraitAwards.map((item) => (
          <AwardCard item={item} orientation="portrait" key={item.id} />
        ))}
      </div>

      <div className="awardsGridLandscape" aria-label="Landscape certificates">
        {landscapeAwards.map((item) => (
          <AwardCard item={item} orientation="landscape" key={item.id} />
        ))}
      </div>
    </div>
  );
}
