"use client";

import { CSSProperties, useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { type TravelPlace, upcomingPlaces, visitedPlaces } from "@/content/travel-content";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function TravelPlaceCard({ place, priority = false }: { place: TravelPlace; priority?: boolean }) {
  return (
    <article className="travelPlaceCard" id={`travel-${place.id}`}>
      <div className="travelPlaceCover">
        <Image
          className="travelPlaceImage"
          src={place.image}
          alt={`${place.title}, ${place.country}`}
          fill
          priority={priority}
          sizes="(max-width: 700px) 50vw, (max-width: 1200px) 33vw, 17vw"
          style={{ "--travel-image-position": place.position ?? "50% 50%" } as CSSProperties}
        />
        {place.tag ? <span className="travelPlaceTag">{place.tag}</span> : null}
        <span className="travelCountryCode" aria-label={place.country}>{place.countryCode}</span>
      </div>
      <div className="travelPlaceMeta">
        <h3>{place.title}</h3>
        <time>{place.date}</time>
      </div>
    </article>
  );
}

function TravelSection({
  id,
  title,
  subtitle,
  places,
  priority = false,
}: {
  id: string;
  title: string;
  subtitle: string;
  places: TravelPlace[];
  priority?: boolean;
}) {
  return (
    <section className="travelPlacesSection" aria-labelledby={`${id}-title`}>
      <header className="travelPlacesHead">
        <h2 id={`${id}-title`}>{title}</h2>
        <p>{subtitle}</p>
      </header>
      <div className="travelPlacesGrid">
        {places.map((place, index) => (
          <TravelPlaceCard place={place} priority={priority && index < 4} key={place.id} />
        ))}
      </div>
    </section>
  );
}

export function TravelContent() {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.utils.toArray<HTMLElement>(".travelPlacesSection").forEach((section) => {
      const head = section.querySelector(".travelPlacesHead");
      if (!head) return;
      gsap.from(head.children, {
        scrollTrigger: { trigger: head, start: "top 88%", once: true },
        opacity: 0,
        y: 32,
        duration: .72,
        stagger: .08,
        ease: "power4.out",
      });
    });

    ScrollTrigger.batch(".travelPlaceCard", {
      start: "top 92%",
      once: true,
      interval: .06,
      batchMax: 6,
      onEnter: (cards) => {
        gsap.fromTo(cards,
          { opacity: 0, y: 48 },
          { opacity: 1, y: 0, duration: .88, stagger: .055, ease: "power4.out", overwrite: true },
        );
        const images = cards.flatMap((card) => Array.from(card.querySelectorAll(".travelPlaceImage")));
        gsap.fromTo(images,
          { scale: 1.1 },
          { scale: 1, duration: 1.15, stagger: .055, ease: "power3.out", overwrite: true },
        );
      },
    });
  }, { scope: rootRef });

  return (
    <div className="travelContentRoot" ref={rootRef}>
      <TravelSection id="upcoming" title="Upcoming" subtitle="Can’t wait!" places={upcomingPlaces} priority />
      <TravelSection id="visited" title="Visited" subtitle="Loved every single one." places={visitedPlaces} />
    </div>
  );
}
