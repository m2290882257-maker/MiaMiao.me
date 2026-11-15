"use client";

import { CSSProperties, useEffect, useMemo, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteContent } from "@/content/site-content";
import { HeroEffects } from "@/components/HeroEffects";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type SplitButtonProps = {
  label: string;
  width: string;
  tone?: "dark" | "soft";
  direction?: "up-right" | "menu";
  shortcut?: string;
  className?: string;
  onClick?: () => void;
  expanded?: boolean;
};

type SplitStyle = CSSProperties & { "--pill-width": string };

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <span className={`menuGlyph${open ? " isOpen" : ""}`} aria-hidden="true">
      <i />
      <i />
    </span>
  );
}

function RollingLabel({ label }: { label: string }) {
  const letters = Array.from(label);
  return (
    <span className="rollingLabel" aria-hidden="true">
      <span className="rollingRow rollingRowCurrent">
        {letters.map((letter, index) => (
          <span className="rollingLetter" style={{ "--letter-index": index } as CSSProperties} key={`a-${index}`}>
            {letter === " " ? "\u00A0" : letter}
          </span>
        ))}
      </span>
      <span className="rollingRow rollingRowNext">
        {letters.map((letter, index) => (
          <span className="rollingLetter" style={{ "--letter-index": index } as CSSProperties} key={`b-${index}`}>
            {letter === " " ? "\u00A0" : letter}
          </span>
        ))}
      </span>
    </span>
  );
}

function SplitButton({
  label,
  width,
  tone = "dark",
  direction = "up-right",
  shortcut,
  className = "",
  onClick,
  expanded,
}: SplitButtonProps) {
  return (
    <button
      className={`splitButton splitButton-${tone} ${className}`}
      style={{ "--pill-width": width } as SplitStyle}
      onClick={onClick}
      aria-expanded={expanded}
      data-cursor="grow"
      type="button"
    >
      <span className="gooBridge" aria-hidden="true" />
      <span className="splitDisc">
        {direction === "menu" ? <MenuIcon open={Boolean(expanded)} /> : <ArrowIcon />}
      </span>
      <span className="splitPill">
        <span className="srOnly">{label}</span>
        <RollingLabel label={label} />
        {shortcut ? <kbd>{shortcut}</kbd> : null}
      </span>
    </button>
  );
}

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

function CursorFollower() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const moveX = gsap.quickTo(cursor, "x", { duration: 0.32, ease: "power3.out" });
    const moveY = gsap.quickTo(cursor, "y", { duration: 0.32, ease: "power3.out" });

    const onMove = (event: MouseEvent) => {
      moveX(event.clientX);
      moveY(event.clientY);
      cursor.dataset.visible = "true";
    };
    const onOver = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      cursor.dataset.grow = target?.closest("[data-cursor='grow']") ? "true" : "false";
    };
    const onDown = () => (cursor.dataset.pressed = "true");
    const onUp = () => (cursor.dataset.pressed = "false");
    const onLeave = () => (cursor.dataset.visible = "false");

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.documentElement.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div className="cursorFollower" ref={cursorRef} aria-hidden="true">
      <span />
    </div>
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
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [askOpen, setAskOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSearchIndex, setActiveSearchIndex] = useState(0);
  const [emailCopied, setEmailCopied] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  const searchResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return siteContent.search;
    return siteContent.search.filter((item) =>
      `${item.category} ${item.label} ${item.detail}`.toLowerCase().includes(query),
    );
  }, [searchQuery]);

  useEffect(() => {
    const stored = window.localStorage.getItem("mia-theme");
    const initial = stored === "dark" || stored === "light" ? stored : "light";
    setTheme(initial);
    document.documentElement.dataset.theme = initial;
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("mia-theme", theme);
  }, [theme]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const typing = event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement;

      if (event.key === "/" && !typing) {
        event.preventDefault();
        setSearchOpen(true);
        setMenuOpen(false);
        setAskOpen(false);
      }
      if (event.key.toLowerCase() === "m" && !typing && !searchOpen) {
        setMenuOpen((value) => !value);
        setAskOpen(false);
      }
      if (event.key === "Escape") {
        setMenuOpen(false);
        setAskOpen(false);
        setSearchOpen(false);
      }
      if (searchOpen && event.key === "ArrowDown") {
        event.preventDefault();
        setActiveSearchIndex((value) => searchResults.length ? (value + 1) % searchResults.length : 0);
      }
      if (searchOpen && event.key === "ArrowUp") {
        event.preventDefault();
        setActiveSearchIndex((value) => searchResults.length ? (value - 1 + searchResults.length) % searchResults.length : 0);
      }
      if (searchOpen && event.key === "Enter" && searchResults[activeSearchIndex]) {
        event.preventDefault();
        const href = searchResults[activeSearchIndex].href;
        if (href.startsWith("#")) {
          const target = document.querySelector(href);
          setSearchOpen(false);
          window.setTimeout(() => target?.scrollIntoView({ behavior: "smooth" }), 80);
        } else {
          window.location.href = href;
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeSearchIndex, searchOpen, searchResults]);

  useEffect(() => {
    if (!searchOpen) return;
    setActiveSearchIndex(0);
    window.setTimeout(() => searchInputRef.current?.focus(), 80);
  }, [searchOpen]);

  useEffect(() => {
    setActiveSearchIndex(0);
  }, [searchQuery]);

  useEffect(() => {
    document.body.style.overflow = menuOpen || askOpen || searchOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, askOpen, searchOpen]);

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

      gsap.from(".nowCard", {
        scrollTrigger: { trigger: ".nowGrid", start: "top 84%" },
        opacity: 0,
        y: 42,
        duration: 0.85,
        stagger: 0.09,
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

  const closePanels = () => {
    setMenuOpen(false);
    setAskOpen(false);
    setSearchOpen(false);
  };

  const openSearch = () => {
    setSearchOpen(true);
    setMenuOpen(false);
    setAskOpen(false);
  };

  const selectSearchResult = (href: string) => {
    if (href.startsWith("#")) {
      const target = document.querySelector(href);
      setSearchOpen(false);
      window.setTimeout(() => target?.scrollIntoView({ behavior: "smooth" }), 80);
    } else {
      window.location.href = href;
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteContent.footer.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${siteContent.footer.email}`;
    }
  };

  return (
    <main ref={rootRef} className="siteRoot" id="top">
      <CursorFollower />

      <div className="cornerControl identityPill" data-cursor="grow">
        <span className="avatarArt" aria-hidden="true">
          <span>{siteContent.identity.initials}</span>
        </span>
        <span>{siteContent.identity.name}</span>
      </div>

      <div className="cornerControl menuControl" style={{ width: "164px" }}>
        <SplitButton
          label={menuOpen ? "Close" : "Menu"}
          width="116px"
          direction="menu"
          shortcut={menuOpen ? "Esc" : "M"}
          onClick={() => {
            setMenuOpen((value) => !value);
            setAskOpen(false);
            setSearchOpen(false);
          }}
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
          onClick={() => {
            setAskOpen((value) => !value);
            setMenuOpen(false);
            setSearchOpen(false);
          }}
          expanded={askOpen}
        />
      </div>

      <section className="hero" aria-labelledby="hero-title">
        <HeroEffects variant="home" />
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
            <SplitButton label={siteContent.hero.cta} width="126px" onClick={scrollToProjects} />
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
          <p className="sectionNote">Temporary project content for visual validation. Every field is ready to be replaced.</p>
        </div>
        <div className="projectGrid">
          {siteContent.projects.map((project) => (
            <article className={`projectCard projectCard-${project.tone}`} id={`project-${project.index}`} key={project.index} data-cursor="grow">
              <div className="projectVisual" aria-hidden="true">
                <span className="visualOrb" />
                <span className="visualGrid" />
                <span className="projectNumber">{project.index}</span>
                <span className="projectStatus">{project.status}</span>
              </div>
              <div className="projectCopy">
                <div>
                  <p className="projectType">{project.type}</p>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                </div>
                <span className="projectArrow"><ArrowIcon /></span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="nowSection" id="now">
        <div className="sectionIntro nowIntro">
          <p className="overline">Right now</p>
          <h2>Life outside<br />the viewport.</h2>
          <p className="sectionNote">A small, living snapshot. Content remains intentionally replaceable.</p>
        </div>
        <div className="nowGrid">
          <article className="nowCard nowListening">
            <div className="recordStage" aria-hidden="true">
              <span className="recordDisc"><i /></span>
              <span className="recordSleeve">KID<br />A</span>
            </div>
            <div className="nowCopy">
              <p className="overline">{siteContent.now.listening.label}</p>
              <h3>{siteContent.now.listening.title}</h3>
              <p>{siteContent.now.listening.detail}</p>
            </div>
          </article>

          <article className="nowCard nowTravel">
            <div className="travelStage" aria-hidden="true">
              <span className="sunDisc" />
              <span className="travelPath" />
              <span className="tripCode">KIX / 27</span>
            </div>
            <div className="nowCopy">
              <p className="overline">{siteContent.now.next.label}</p>
              <h3>{siteContent.now.next.title}</h3>
              <p>{siteContent.now.next.detail}</p>
            </div>
          </article>

          <article className="nowCard nowPhoto">
            <div className="weeklyPhoto" aria-hidden="true"><span>18:42</span></div>
            <div className="nowCopy">
              <p className="overline">{siteContent.now.photo.label}</p>
              <h3>{siteContent.now.photo.title}</h3>
              <p>{siteContent.now.photo.detail}</p>
            </div>
          </article>
        </div>
      </section>

      <section className="photoSection" id="photos">
        <div className="photoHeading">
          <div>
            <p className="overline">Visual notebook / 2026</p>
            <h2>Things worth<br />noticing.</h2>
          </div>
          <p>A horizontal reel of temporary studies. On touch devices it becomes a native swipeable gallery.</p>
        </div>
        <div className="photoReel" aria-label="Photo studies">
          <div className="photoTrack">
            {[0, 1].map((copy) => (
              <div className="photoSet" aria-hidden={copy === 1} key={copy}>
                {siteContent.photos.map((photo) => (
                  <figure className={`photoCard photoCard-${photo.tone}`} key={`${copy}-${photo.id}`}>
                    <span className="photoGrain" />
                    <figcaption><span>{photo.caption}</span><small>{photo.id}</small></figcaption>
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
            <button className={`emailButton${emailCopied ? " isCopied" : ""}`} type="button" onClick={copyEmail} data-cursor="grow">
              <span>{emailCopied ? "Copied to clipboard" : siteContent.footer.email}</span>
              <i>{emailCopied ? "✓" : <ArrowIcon />}</i>
            </button>
          </div>

          <div className="footerMetaGrid">
            <div className="footerMetaBlock">
              <p className="overline">Elsewhere</p>
              <div className="socialLinks">
                {siteContent.footer.socials.map((social) => <a href="#top" key={social}>{social}<ArrowIcon /></a>)}
              </div>
            </div>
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

      <button
        className={`panelScrim${menuOpen || askOpen || searchOpen ? " isVisible" : ""}`}
        aria-label="Close overlay"
        onClick={closePanels}
        tabIndex={menuOpen || askOpen || searchOpen ? 0 : -1}
      />

      <section className={`spotlight${searchOpen ? " isOpen" : ""}`} role="dialog" aria-modal="true" aria-hidden={!searchOpen} aria-label="Search Mia's portfolio">
        <div className="spotlightInputWrap">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4 4" /></svg>
          <input
            ref={searchInputRef}
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search pages, projects, contact…"
            aria-label="Search"
          />
          <kbd>Esc</kbd>
        </div>
        <div className="spotlightResults" role="listbox">
          <div className="spotlightMeta"><span>{searchResults.length} results</span><span>↑↓ Navigate · Enter Select</span></div>
          {searchResults.length ? searchResults.map((result, index) => (
            <button
              className={index === activeSearchIndex ? "isActive" : ""}
              type="button"
              role="option"
              aria-selected={index === activeSearchIndex}
              onMouseEnter={() => setActiveSearchIndex(index)}
              onClick={() => selectSearchResult(result.href)}
              key={`${result.category}-${result.label}-${index}`}
            >
              <span className="searchCategory">{result.category}</span>
              <span className="searchResultCopy"><strong>{result.label}</strong><small>{result.detail}</small></span>
              <i><ArrowIcon /></i>
            </button>
          )) : <p className="searchEmpty">Nothing found. Try “work”, “photos” or “contact”.</p>}
        </div>
      </section>

      <aside className={`menuPanel${menuOpen ? " isOpen" : ""}`} aria-hidden={!menuOpen}>
        <div className="menuFeature">
          <p className="overline">Mia&apos;s space</p>
          <div className="menuFeatureArt"><span>MM</span></div>
          <p>A personal archive of work, ideas and things worth noticing.</p>
          <button className="menuSearchButton" type="button" onClick={openSearch}><span>Search everything</span><kbd>/</kbd></button>
        </div>
        <nav className="menuPages" aria-label="Primary navigation">
          <p className="overline">Pages</p>
          <ol>
            {siteContent.menu.map((item, index) => (
              <li key={item} style={{ "--item-index": index } as CSSProperties}>
                <a href={item === "Home" ? "/" : `/${item.toLowerCase()}`} data-cursor="grow" onClick={closePanels}>
                  <span>{item}</span><small>0{index + 1}</small>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </aside>

      <aside className={`askPanel${askOpen ? " isOpen" : ""}`} aria-hidden={!askOpen}>
        <div className="askPanelHead">
          <span className="askMark">M</span>
          <button type="button" onClick={() => setAskOpen(false)} aria-label="Close Ask Mia AI">×</button>
        </div>
        <p className="overline">Ask Mia AI / Prototype</p>
        <h2>What would you like to know?</h2>
        <p>This interaction is ready for visual review. The real AI connection and Mia&apos;s content will be added later.</p>
        <div className="promptList">
          <button type="button">Tell me about Mia&apos;s work <ArrowIcon /></button>
          <button type="button">Show selected projects <ArrowIcon /></button>
          <button type="button">How can we collaborate? <ArrowIcon /></button>
        </div>
        <div className="fakeComposer"><span>Ask anything…</span><i><ArrowIcon /></i></div>
      </aside>
    </main>
  );
}
