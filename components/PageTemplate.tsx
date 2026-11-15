"use client";

import { CSSProperties, useEffect, useMemo, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { type TemplatePage } from "@/content/page-templates";
import { siteContent } from "@/content/site-content";
import { HeroEffects } from "@/components/HeroEffects";
import { ViewportVideo } from "@/components/ViewportVideo";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const navigation = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Awards", href: "/awards" },
  { label: "Travel", href: "/travel" },
  { label: "Photos", href: "/photos" },
  { label: "Tools", href: "/tools" },
] as const;

function ArrowIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>;
}

function TemplateSplitButton({ label, menu = false }: { label: string; menu?: boolean }) {
  return (
    <span className="templateSplitButton">
      <i className="templateSplitDisc">{menu ? <span className="templateMenuGlyph"><b /><b /></span> : <ArrowIcon />}</i>
      <span>{label}</span>
    </span>
  );
}

function TemplateCursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = ref.current;
    if (!cursor || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const moveX = gsap.quickTo(cursor, "x", { duration: .32, ease: "power3.out" });
    const moveY = gsap.quickTo(cursor, "y", { duration: .32, ease: "power3.out" });
    const move = (event: MouseEvent) => { moveX(event.clientX); moveY(event.clientY); cursor.dataset.visible = "true"; };
    const over = (event: MouseEvent) => { cursor.dataset.grow = event.target instanceof Element && event.target.closest("a,button") ? "true" : "false"; };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => { window.removeEventListener("mousemove", move); window.removeEventListener("mouseover", over); };
  }, []);

  return <div className="cursorFollower" ref={ref} aria-hidden="true"><span /></div>;
}

export function PageTemplate({ page }: { page: TemplatePage }) {
  const rootRef = useRef<HTMLElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [askOpen, setAskOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  const searchResults = useMemo(() => {
    const pageResults = navigation.map((item) => ({ label: item.label, detail: "Page", href: item.href }));
    const itemResults = page.items.map((item, index) => ({ label: item.title, detail: item.eyebrow, href: `#item-${index + 1}` }));
    const all = [...pageResults, ...itemResults];
    const normalized = query.trim().toLowerCase();
    return normalized ? all.filter((item) => `${item.label} ${item.detail}`.toLowerCase().includes(normalized)) : all;
  }, [page.items, query]);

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
        setSearchOpen(true); setMenuOpen(false); setAskOpen(false);
      }
      if (event.key.toLowerCase() === "m" && !typing && !searchOpen) {
        setMenuOpen((value) => !value); setAskOpen(false);
      }
      if (event.key === "Escape") { setMenuOpen(false); setAskOpen(false); setSearchOpen(false); }
      if (searchOpen && event.key === "ArrowDown") { event.preventDefault(); setActiveIndex((value) => searchResults.length ? (value + 1) % searchResults.length : 0); }
      if (searchOpen && event.key === "ArrowUp") { event.preventDefault(); setActiveIndex((value) => searchResults.length ? (value - 1 + searchResults.length) % searchResults.length : 0); }
      if (searchOpen && event.key === "Enter" && searchResults[activeIndex]) {
        event.preventDefault();
        const result = searchResults[activeIndex];
        if (result.href.startsWith("#")) {
          setSearchOpen(false);
          document.querySelector(result.href)?.scrollIntoView({ behavior: "smooth" });
        } else window.location.href = result.href;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, searchOpen, searchResults]);

  useEffect(() => {
    document.body.style.overflow = menuOpen || askOpen || searchOpen ? "hidden" : "";
    if (searchOpen) window.setTimeout(() => searchRef.current?.focus(), 60);
    return () => { document.body.style.overflow = ""; };
  }, [askOpen, menuOpen, searchOpen]);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.timeline({ defaults: { ease: "power4.out" } })
      .from(".templateWord span", { opacity: 0, yPercent: 35, skewY: 8, duration: .9, stagger: .06 })
      .from(".templateEyebrow", { opacity: 0, y: 18, duration: .55 }, .18)
      .from(".templateHeroLine", { opacity: 0, yPercent: 70, duration: .9, stagger: .08 }, .25)
      .from(".templateHeroIntro", { opacity: 0, y: 20, duration: .65 }, .6);
    gsap.from(".templateCard", {
      scrollTrigger: { trigger: ".templateGrid", start: "top 82%" },
      opacity: 0, y: 48, duration: .85, stagger: .07, ease: "power4.out",
    });
  }, { scope: rootRef });

  const closePanels = () => { setMenuOpen(false); setAskOpen(false); setSearchOpen(false); };
  const chooseSearch = (href: string) => {
    if (href.startsWith("#")) {
      closePanels();
      window.setTimeout(() => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" }), 80);
    } else window.location.href = href;
  };

  return (
    <main ref={rootRef} className={`templateRoot template-${page.layout}`} id="top">
      <TemplateCursor />

      <a className="cornerControl identityPill" href="/" data-cursor="grow">
        <span className="avatarArt" aria-hidden="true"><span>{siteContent.identity.initials}</span></span>
        <span>{siteContent.identity.name}</span>
      </a>

      <button className="cornerControl templateMenuButton" type="button" onClick={() => { setMenuOpen((value) => !value); setAskOpen(false); setSearchOpen(false); }}>
        <TemplateSplitButton label={menuOpen ? "Close" : "Menu"} menu />
        <kbd>{menuOpen ? "Esc" : "M"}</kbd>
      </button>

      <button className="cornerControl themeControl" type="button" onClick={() => setTheme((value) => value === "light" ? "dark" : "light")} aria-label="Toggle theme">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
      </button>

      <button className="cornerControl templateAskButton" type="button" onClick={() => { setAskOpen((value) => !value); setMenuOpen(false); setSearchOpen(false); }}>
        <TemplateSplitButton label="Ask Mia AI" />
      </button>

      <section className="templateHero" aria-labelledby="page-title">
        <HeroEffects variant={page.slug} />
        <div className="templateWord" aria-hidden="true">
          {Array.from(page.backgroundWord).map((letter, index) => <span key={`${letter}-${index}`}>{letter}</span>)}
        </div>
        <div className="templateHeroContent">
          <p className="templateEyebrow overline">{page.eyebrow}</p>
          <h1 id="page-title">
            {page.title.map((line) => <span className="templateHeroClip" key={line}><span className="templateHeroLine">{line}</span></span>)}
          </h1>
          <p className="templateHeroIntro">{page.intro}</p>
          <button className="searchHint" type="button" onClick={() => setSearchOpen(true)}><span>Spotlight search</span><kbd>/</kbd></button>
        </div>
      </section>

      <section className="templateContent" id="content">
        <header className="templateSectionHead">
          <p className="overline">{page.sectionLabel}</p>
          <h2>{page.sectionTitle.split("\n").map((line) => <span key={line}>{line}</span>)}</h2>
          <p>{page.intro}</p>
        </header>

        <div className={`templateGrid templateGrid-${page.layout}`}>
          {page.items.map((item, index) => (
            <article className={`templateCard templateTone-${item.tone}`} id={`item-${index + 1}`} key={`${item.title}-${index}`}>
              <div className="templateMedia" aria-hidden="true">
                <span className="templateShape" />
                <span className="templateIndex">{String(index + 1).padStart(2, "0")}</span>
                {item.meta ? <span className="templateBadge">{item.meta}</span> : null}
              </div>
              <div className="templateCardCopy">
                <p className="overline">{item.eyebrow}</p>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
                <i><ArrowIcon /></i>
              </div>
            </article>
          ))}
        </div>
      </section>

      {page.slug === "work" ? <ViewportVideo /> : null}

      <footer className="templateFooter">
        <div>
          <p className="overline">End of {page.label}</p>
          <h2>Have something<br />interesting in mind?</h2>
          <a className="templateEmail" href="mailto:hello@miamiao.design"><span>hello@miamiao.design</span><i><ArrowIcon /></i></a>
        </div>
        <nav aria-label="Footer navigation">
          {navigation.map((item) => <a className={item.href === `/${page.slug}` ? "isCurrent" : ""} href={item.href} key={item.href}>{item.label}</a>)}
        </nav>
        <p>© {new Date().getFullYear()} Mia Miao / Shanghai</p>
      </footer>

      <button className={`panelScrim${menuOpen || askOpen || searchOpen ? " isVisible" : ""}`} aria-label="Close overlay" onClick={closePanels} />

      <aside className={`menuPanel${menuOpen ? " isOpen" : ""}`} aria-hidden={!menuOpen}>
        <div className="menuFeature">
          <p className="overline">Currently viewing</p>
          <div className={`menuFeatureArt templateTone-${page.items[0]?.tone ?? "ink"}`}><span>{page.backgroundWord}</span></div>
          <p>{page.intro}</p>
          <button className="menuSearchButton" type="button" onClick={() => { setSearchOpen(true); setMenuOpen(false); }}><span>Search everything</span><kbd>/</kbd></button>
        </div>
        <nav className="menuPages" aria-label="Primary navigation">
          <p className="overline">Pages</p>
          <ol>
            {navigation.map((item, index) => (
              <li className={item.href === `/${page.slug}` ? "isCurrent" : ""} style={{ "--item-index": index } as CSSProperties} key={item.href}>
                <a href={item.href}><span>{item.label}</span><small>0{index + 1}</small></a>
              </li>
            ))}
          </ol>
        </nav>
      </aside>

      <aside className={`askPanel${askOpen ? " isOpen" : ""}`} aria-hidden={!askOpen}>
        <div className="askPanelHead"><span className="askMark">M</span><button type="button" onClick={() => setAskOpen(false)} aria-label="Close Ask Mia AI">×</button></div>
        <p className="overline">Ask Mia AI / {page.label}</p>
        <h2>What would you like to know?</h2>
        <p>The interface is ready for visual review. Mia&apos;s final content and the AI connection will be added later.</p>
        <div className="promptList"><button type="button">Summarise this page <ArrowIcon /></button><button type="button">Show related work <ArrowIcon /></button><button type="button">How can we collaborate? <ArrowIcon /></button></div>
        <div className="fakeComposer"><span>Ask anything…</span><i><ArrowIcon /></i></div>
      </aside>

      <section className={`spotlight${searchOpen ? " isOpen" : ""}`} role="dialog" aria-modal="true" aria-hidden={!searchOpen} aria-label="Search Mia's portfolio">
        <div className="spotlightInputWrap">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4 4" /></svg>
          <input ref={searchRef} value={query} onChange={(event) => { setQuery(event.target.value); setActiveIndex(0); }} placeholder="Search pages and this archive…" aria-label="Search" />
          <kbd>Esc</kbd>
        </div>
        <div className="spotlightResults" role="listbox">
          <div className="spotlightMeta"><span>{searchResults.length} results</span><span>↑↓ Navigate · Enter Select</span></div>
          {searchResults.map((result, index) => (
            <button className={index === activeIndex ? "isActive" : ""} type="button" role="option" aria-selected={index === activeIndex} onMouseEnter={() => setActiveIndex(index)} onClick={() => chooseSearch(result.href)} key={`${result.href}-${index}`}>
              <span className="searchCategory">{result.detail}</span><span className="searchResultCopy"><strong>{result.label}</strong><small>{result.href.startsWith("#") ? page.label : "Page"}</small></span><i><ArrowIcon /></i>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
