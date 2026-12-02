"use client";

import { CSSProperties, useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteContent } from "@/content/site-content";
import { globalSearchEntries } from "@/content/site-search";
import { RevealButton } from "@/components/RevealButton";
import { SplitButton } from "@/components/SplitButton";
import { ProjectDetailView } from "@/components/project-detail/ProjectDetailView";
import { useProjectDetail } from "@/components/project-detail/useProjectDetail";
import { AskMiaPanel } from "@/components/ask-mia/AskMiaPanel";
import { ContactEmailButton } from "@/components/site/ContactEmailButton";
import { CursorFollower } from "@/components/site/CursorFollower";
import { MenuPanel } from "@/components/site/MenuPanel";
import { ProfileAvatar } from "@/components/site/ProfileAvatar";
import { Spotlight } from "@/components/site/Spotlight";
import { ViewportVideo } from "@/components/site/ViewportVideo";
import { useSiteChrome } from "@/components/site/useSiteChrome";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function ThemeIcon({ theme }: { theme: "light" | "dark" }) {
  if (theme === "dark") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20 15.2A8.5 8.5 0 0 1 8.8 4 8.5 8.5 0 1 0 20 15.2Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}

function FlipClock() {
  const [time, setTime] = useState("--:--:--");

  useEffect(() => {
    const update = () => {
      setTime(new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Shanghai",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(new Date()));
    };
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="flipClock" aria-label={`Current time in Shanghai ${time}`}>
      {Array.from(time).map((character, index) => (
        character === ":" ? <span className="clockColon" key={`colon-${index}`}>:</span> : (
          <span className="flipDigit" key={`${index}-${character}`}>
            <span>{character}</span>
          </span>
        )
      ))}
    </div>
  );
}

export function HomePrototype() {
  const rootRef = useRef<HTMLElement>(null);
  const projectDetail = useProjectDetail("home");
  const {
    menuOpen, askOpen, searchOpen, searchQuery, activeSearchIndex, emailCopied, theme, searchResults,
    setSearchQuery, setActiveSearchIndex, setAskOpen, setTheme,
    closePanels, openSearch, chooseSearch, toggleMenu, toggleAsk, copyEmail,
  } = useSiteChrome(globalSearchEntries);

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        gsap.set("[data-enter]", { clearProps: "all", opacity: 1, y: 0, skewY: 0 });
        return;
      }

      const timeline = gsap.timeline({ defaults: { ease: "power4.out" } });
      timeline
        .from(".hugeWord span", {
          opacity: 0,
          yPercent: 35,
          skewY: 8,
          transformOrigin: "50% 100%",
          duration: 0.9,
          stagger: 0.06,
        })
        .from(".heroEyebrow", { opacity: 0, y: 20, duration: 0.6 }, 0.2)
        .from(".heroLine", { opacity: 0, yPercent: 65, duration: 0.9, stagger: 0.08 }, 0.28)
        .from(".heroCta", { opacity: 0, y: 20, duration: 0.65 }, 0.68)
        .from(".cornerControl", { opacity: 0, scale: 0.9, duration: 0.55, stagger: 0.05 }, 0.5);

      gsap.from(".projectCard", {
        scrollTrigger: { trigger: ".projectGrid", start: "top 82%" },
        opacity: 0,
        y: 48,
        duration: 0.9,
        stagger: 0.1,
        ease: "power4.out",
      });

      gsap.from(".photoReel", {
        scrollTrigger: { trigger: ".photoSection", start: "top 84%" },
        opacity: 0,
        y: 38,
        duration: 0.9,
        ease: "power4.out",
      });
    },
    { scope: rootRef },
  );

  const scrollToProjects = () => {
    document.getElementById("work-preview")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main ref={rootRef} className="siteRoot" id="top">
      <CursorFollower />

      <div className="cornerControl identityPill" data-cursor="grow">
        <ProfileAvatar className="avatarArt" />
        <span>{siteContent.identity.name}</span>
      </div>

      <div className="cornerControl menuControl" style={{ width: "164px" }}>
        <SplitButton
          label={menuOpen ? "Close" : "Menu"}
          width="116px"
          direction="menu"
          shortcut={menuOpen ? "Esc" : "M"}
          onClick={toggleMenu}
          expanded={menuOpen}
        />
      </div>

      <button
        className="cornerControl themeControl"
        type="button"
        onClick={() => setTheme((value) => (value === "light" ? "dark" : "light"))}
        aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
        data-cursor="grow"
      >
        <ThemeIcon theme={theme} />
      </button>

      <div className="cornerControl askControl" style={{ width: "202px" }}>
        <SplitButton
          label="Ask Mia AI"
          width="154px"
          tone="soft"
          onClick={toggleAsk}
          expanded={askOpen}
        />
      </div>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hugeWord" aria-hidden="true">
          {Array.from(siteContent.hero.backgroundWord).map((letter, index) => (
            <span key={`${letter}-${index}`}>{letter}</span>
          ))}
        </div>
        <div className="heroContent">
          <p className="heroEyebrow">{siteContent.hero.eyebrow}</p>
          <h1 id="hero-title" className="heroTitle">
            {siteContent.hero.lines.map((line) => (
              <span className="heroLineClip" key={line}>
                <span className="heroLine">{line}</span>
              </span>
            ))}
          </h1>
          <div className="heroCta">
            <SplitButton className="heroSplitButton" label={siteContent.hero.cta} width="126px" onClick={scrollToProjects} />
          </div>
          <button className="searchHint" type="button" onClick={openSearch} data-cursor="grow">
            <span>Spotlight search</span><kbd>/</kbd>
          </button>
        </div>
      </section>

      <section className="marqueeSection" aria-label="Practice areas">
        <div className="marqueeTrack">
          {[0, 1].map((copy) => (
            <div className="marqueeSet" aria-hidden={copy === 1} key={copy}>
              {siteContent.marquee.map((item) => (
                <span key={`${copy}-${item}`}>
                  {item}<i>✦</i>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className="projectSection" id="work-preview">
        <div className="sectionIntro">
          <p className="overline">Selected experiments</p>
          <h2>Built with clarity.<br />Finished with character.</h2>
        </div>
        <div className="projectGrid">
          {siteContent.projects.map((project) => (
            <article className={`projectCard projectCard-${project.tone} revealViewScope`} id={`project-${project.index}`} key={project.index} data-cursor="grow">
              <div className="projectVisual hasProjectMedia" aria-hidden="true">
                {project.media.kind === "image" ? (
                  <img
                    className="projectMedia"
                    src={project.media.src}
                    alt=""
                    style={{
                      objectPosition: project.media.position ?? "50% 50%",
                      "--project-media-scale": project.media.scale ?? 1,
                      "--project-media-hover-scale": project.media.hoverScale ?? 1.055,
                    } as CSSProperties}
                  />
                ) : (
                  <ViewportVideo
                    className="projectMedia"
                    src={project.media.src}
                    style={{
                      objectPosition: project.media.position ?? "50% 50%",
                      "--project-media-scale": project.media.scale ?? 1,
                      "--project-media-hover-scale": project.media.hoverScale ?? 1.055,
                    } as CSSProperties}
                  />
                )}
                <span className="projectNumber">{project.index}</span>
                <span className="projectStatus">{project.status}</span>
              </div>
              <div className="projectCopy">
                <div>
                  <p className="projectType">{project.type}</p>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                </div>
                <RevealButton
                  title={project.title}
                  onClick={(event) => {
                    closePanels();
                    projectDetail.openProject(Number(project.index), event.currentTarget);
                  }}
                />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="photoSection" id="photos">
        <div className="photoHeading">
          <div>
            <p className="overline">Visual notebook / 2026</p>
            <h2>Life, as I<br />see it.</h2>
          </div>
        </div>
        <div className="photoReel" aria-label="Photo studies">
          <div
            className="photoTrack"
            style={{ "--photo-count": siteContent.photos.length } as CSSProperties}
          >
            {[0, 1].map((copy) => (
              <div className="photoSet" aria-hidden={copy === 1} key={copy}>
                {siteContent.photos.map((photo) => (
                  <figure className="photoCard" key={`${copy}-${photo.src}`}>
                    <img
                      className="photoImage"
                      src={photo.src}
                      alt={copy === 0 ? photo.alt : ""}
                      loading={copy === 0 ? "eager" : "lazy"}
                      decoding="async"
                      draggable={false}
                    />
                    <figcaption><span>{photo.caption}</span></figcaption>
                  </figure>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="siteFooter" id="contact">
        <div className="footerCard">
          <div className="footerTop">
            <p className="overline">That&apos;s all folks!</p>
            <span className="statusDot"><i /> Available for selected collaborations</span>
          </div>

          <div className="footerLead">
            <h2>I craft digital<br />experiences for humans.</h2>
            <ContactEmailButton className="emailButton" copied={emailCopied} onClick={copyEmail} />
          </div>

          <div className="footerMetaGrid">
            <div className="footerMetaBlock locationBlock">
              <p className="overline">Based in</p>
              <strong>{siteContent.footer.location}</strong>
              <span>{siteContent.footer.coordinates}</span>
            </div>
            <div className="footerMetaBlock timeBlock">
              <p className="overline">Local time</p>
              <FlipClock />
            </div>
          </div>

          <div className="footerBottom">
            <p>© {new Date().getFullYear()} Mia Miao</p>
            <p>Designed and developed with care</p>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
      </footer>

      <ProjectDetailView
        project={projectDetail.activeProject}
        onClose={projectDetail.closeProject}
        onNavigate={projectDetail.navigateProject}
      />

      <button
        className={`panelScrim${menuOpen || askOpen || searchOpen ? " isVisible" : ""}`}
        aria-label="Close overlay"
        aria-hidden={!(menuOpen || askOpen || searchOpen)}
        disabled={!(menuOpen || askOpen || searchOpen)}
        onClick={closePanels}
        tabIndex={menuOpen || askOpen || searchOpen ? 0 : -1}
      />

      <Spotlight
        open={searchOpen}
        query={searchQuery}
        results={searchResults}
        activeIndex={activeSearchIndex}
        placeholder="Search pages, projects, contact…"
        onQueryChange={setSearchQuery}
        onActiveIndexChange={setActiveSearchIndex}
        onSelect={chooseSearch}
        onClose={closePanels}
      />

      <MenuPanel
        open={menuOpen}
        currentHref="/"
        eyebrow="Mia's space"
        description="A personal archive of work, ideas and things worth noticing."
        onOpenSearch={openSearch}
        onClose={closePanels}
      />

      <AskMiaPanel open={askOpen} onClose={() => setAskOpen(false)} contextLabel="Home" />
    </main>
  );
}
