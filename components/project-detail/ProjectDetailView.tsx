"use client";

import { Fragment, useEffect, useMemo, useRef } from "react";
import { getProjectDetail, type ProjectDetail, type ProjectDetailMedia } from "@/content/project-details";

type ProjectDetailViewProps = {
  project: ProjectDetail | null;
  onClose: () => void;
  onNavigate: (projectNumber: number) => void;
};

function DetailMedia({ media, hero = false, wide = false }: { media: ProjectDetailMedia; hero?: boolean; wide?: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.45) {
        void video.play().catch(() => undefined);
      } else {
        video.pause();
      }
    }, { threshold: [0, 0.45, 1] });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <figure className={`projectDetailMedia${hero ? " projectDetailMedia-hero" : ""}${wide ? " projectDetailMedia-wide" : ""}`}>
      {media.kind === "video" ? (
        <video ref={videoRef} src={media.src} aria-label={media.alt} muted loop playsInline controls preload="metadata" />
      ) : (
        <img src={media.src} alt={media.alt} loading={hero ? "eager" : "lazy"} decoding="async" />
      )}
    </figure>
  );
}

function splitMedia<T>(items: T[], groupCount: number) {
  if (groupCount < 1) return [];
  const base = Math.floor(items.length / groupCount);
  const remainder = items.length % groupCount;
  let cursor = 0;
  return Array.from({ length: groupCount }, (_, index) => {
    const size = base + (index < remainder ? 1 : 0);
    const group = items.slice(cursor, cursor + size);
    cursor += size;
    return group;
  });
}

export function ProjectDetailView({ project, onClose, onNavigate }: ProjectDetailViewProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const nextProject = getProjectDetail(project?.nextNumber ?? null);
  const remainingMedia = useMemo(() => project?.media.slice(1) ?? [], [project]);
  const mediaGroups = useMemo(
    () => splitMedia(remainingMedia, project?.narrative?.sections.length ?? 0),
    [project?.narrative?.sections.length, remainingMedia],
  );

  useEffect(() => {
    if (!project) return;
    scrollerRef.current?.scrollTo({ top: 0, behavior: "auto" });
    window.requestAnimationFrame(() => titleRef.current?.focus({ preventScroll: true }));
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, project]);

  if (!project) return null;

  return (
    <section className="projectDetailLayer" aria-label={`${project.title} project details`}>
      <div className="projectDetailScroller" ref={scrollerRef}>
        <div className="projectDetailGrid">
          <aside className="projectDetailAside">
            <button className="projectDetailBack" type="button" onClick={onClose}>Back</button>
            <p className="projectDetailEyebrow">{project.numberLabel} / {project.category}</p>
            <h1 ref={titleRef} tabIndex={-1}>{project.title}</h1>
            <p className="projectDetailSummary">{project.summary}</p>

            <details className="projectDetailFacts">
              <summary><span>More Info</span><i aria-hidden="true">+</i></summary>
              <div className="projectDetailFactsBody">
                <dl>
                  {project.narrative?.facts.map((fact) => (
                    <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>
                  )) ?? (
                    <>
                      <div><dt>Format</dt><dd>{project.format || project.category}</dd></div>
                      <div><dt>Archive</dt><dd>{project.status || "Project documentation and selected media."}</dd></div>
                    </>
                  )}
                  <div><dt>Media</dt><dd>{project.media.length} selected {project.media.length === 1 ? "asset" : "assets"}</dd></div>
                </dl>
              </div>
            </details>
            {project.number === 14 && (
              <a className="projectDetailReport" href="/reports/a-glimpse-of-ming">
                Video Evaluation
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M5 19 19 5M6 5h13v13" />
                </svg>
              </a>
            )}
          </aside>

          <div className="projectDetailNarrative">
            <DetailMedia media={project.media[0]} hero />

            {project.narrative ? (
              <>
                {project.narrative.sections.map((section, sectionIndex) => {
                  const group = mediaGroups[sectionIndex] ?? [];
                  return (
                    <Fragment key={section.eyebrow}>
                      <section className="projectDetailStory">
                        <p className="projectDetailStoryEyebrow">{section.eyebrow}</p>
                        <h2>{section.title}</h2>
                        <div className="projectDetailStoryCopy">
                          {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                        </div>
                      </section>
                      {group.length ? (
                        <div className="projectDetailMediaGrid">
                          {group.map((media, index) => {
                            const ratio = media.width && media.height ? media.width / media.height : 16 / 9;
                            const wide = media.kind === "video" || ratio > 1.45 || group.length === 1 || index % 5 === 4;
                            return <DetailMedia media={media} wide={wide} key={media.src} />;
                          })}
                        </div>
                      ) : null}
                    </Fragment>
                  );
                })}
                <section className="projectDetailStory projectDetailStory-outcome">
                  <p className="projectDetailStoryEyebrow">Project status</p>
                  <h2>Outcome &amp; boundary</h2>
                  <div className="projectDetailStoryCopy"><p>{project.narrative.outcome}</p></div>
                </section>
              </>
            ) : (
              <>
                <section className="projectDetailIntro">
                  <p>Project archive</p>
                  <h2>Built from the work itself.</h2>
                  <p>{project.summary}</p>
                </section>
                {remainingMedia.length ? (
                  <div className="projectDetailMediaGrid">
                    {remainingMedia.map((media, index) => {
                      const ratio = media.width && media.height ? media.width / media.height : 16 / 9;
                      const wide = media.kind === "video" || ratio > 1.45 || remainingMedia.length === 1 || (index > 0 && index % 5 === 4);
                      return <DetailMedia media={media} wide={wide} key={media.src} />;
                    })}
                  </div>
                ) : null}
              </>
            )}

            {nextProject ? (
              <button className="projectDetailNext" type="button" onClick={() => onNavigate(nextProject.number)}>
                <span>Next project</span>
                <strong>{nextProject.title}</strong>
                <small>{nextProject.numberLabel} / {nextProject.category}</small>
              </button>
            ) : null}

            <p className="projectDetailCopyright">© {new Date().getFullYear()} Mia Miao. All rights reserved.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

