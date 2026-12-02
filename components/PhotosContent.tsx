"use client";

import Image from "next/image";
import { siteContent } from "@/content/site-content";

const tickerItems = [
  "28 frames / 2026",
  "Everyday life / observed",
  "Friends & places / remembered",
  "Small moments / kept",
  "Light & weather / noticed",
] as const;

const editorialCards = [
  { label: "People", photoIndex: 18, note: "Shared afternoons" },
  { label: "Places", photoIndex: 26, note: "Somewhere worth returning to" },
  { label: "Recent frame", photoIndex: 27, note: "Life by the water" },
] as const;

function ArrowIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>;
}

function TickerSet({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="photosTickerSet" aria-hidden={hidden || undefined}>
      {tickerItems.map((item) => <span key={item}>{item}</span>)}
    </div>
  );
}

export function PhotosContent() {
  const photos = siteContent.photos;
  const feature = photos[26];

  return (
    <div className="photosReferenceRoot">
      <section className="photosTicker" aria-label="Photo archive summary">
        <div className="photosTickerTrack">
          <TickerSet />
          <TickerSet hidden />
        </div>
      </section>

      <section className="photosFeature" id="photo-archive" aria-labelledby="photos-feature-title">
        <div className="photosFeatureMedia">
          <Image src={feature.src} alt={feature.alt} fill loading="eager" sizes="(max-width: 900px) 100vw, 94vw" />
        </div>
        <div className="photosFeatureCopy">
          <p className="overline">Personal archive</p>
          <h2 id="photos-feature-title">A camera roll with<br />a point of view.</h2>
          <p>Everyday scenes, people and places kept as a visual record of ordinary life.</p>
          <a href="#photo-stories" aria-label="Continue to selected photo stories"><ArrowIcon /></a>
        </div>
      </section>

      <section className="photosEditorial" id="photo-stories" aria-label="Selected photo stories">
        {editorialCards.map((card, index) => {
          const photo = photos[card.photoIndex];
          return (
            <article className="photosEditorialCard" key={card.label}>
              <p className="overline">{card.label}</p>
              <div className="photosEditorialMedia">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 700px) 88vw, (max-width: 1000px) 50vw, 31vw"
                />
              </div>
              <div className="photosEditorialCopy">
                <div><h3>{photo.caption}</h3><p>{card.note}</p></div>
                <span aria-hidden="true"><ArrowIcon /></span>
              </div>
            </article>
          );
        })}
      </section>

      <section className="photosFilmstrip" aria-label="Photo archive, horizontally moving">
        <div className="photosFilmstripTrack">
          {[false, true].map((hidden) => (
            <div className="photosFilmstripSet" aria-hidden={hidden || undefined} key={String(hidden)}>
              {photos.map((photo, index) => (
                <figure className="photosFilmstripCard" key={`${hidden ? "duplicate" : "original"}-${photo.src}`}>
                  <Image
                    src={photo.src}
                    alt={hidden ? "" : photo.alt}
                    fill
                    loading={hidden || index > 3 ? "lazy" : "eager"}
                    sizes="(max-width: 700px) 78vw, 25vw"
                  />
                </figure>
              ))}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
