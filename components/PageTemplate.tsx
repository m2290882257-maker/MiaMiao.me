"use client";

import { CSSProperties, useMemo, useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { type TemplateItem, type TemplatePage } from "@/content/page-templates";
import { siteContent } from "@/content/site-content";
import { siteNavigation } from "@/content/site-navigation";
import { getPageSearchEntries } from "@/content/site-search";
import { RevealButton } from "@/components/RevealButton";
import { SplitButton } from "@/components/SplitButton";
import { AwardsGrid } from "@/components/AwardsGrid";
import { AboutContent } from "@/components/AboutContent";
import { PhotosContent } from "@/components/PhotosContent";
import { ToolsContent } from "@/components/ToolsContent";
import { TravelContent } from "@/components/TravelContent";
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

const workCaseGroupSizes = [2, 2, 2, 3, 2, 4] as const;

function ArrowIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>;
}

function TemplateProjectMedia({ media, priority = false }: { media: NonNullable<TemplateItem["media"]>; priority?: boolean }) {
  const style = {
    "--project-media-position": media.position ?? "50% 50%",
    "--project-media-scale": media.scale ?? 1,
    "--project-media-hover-scale": media.hoverScale ?? 1.06,
  } as CSSProperties;

  return (
    <div className="templateProjectMedia" style={style}>
      {media.kind === "image" ? (
        <Image
          src={media.src}
          alt={media.alt}
          fill
          priority={priority}
          sizes="(max-width: 700px) 100vw, (max-width: 1200px) 50vw, 46vw"
        />
      ) : (
        <ViewportVideo src={media.src} ariaLabel={media.alt} />
      )}
    </div>
  );
}

export function PageTemplate({ page, children }: { page: TemplatePage; children?: React.ReactNode }) {
  const rootRef = useRef<HTMLElement>(null);
  const projectDetail = useProjectDetail("work");
  const revealLabel = page.slug === "about" ? "Read" : page.slug === "tools" ? "Get" : page.slug === "work" || page.slug === "travel" ? "View" : null;
  const searchEntries = useMemo(() => getPageSearchEntries(page), [page]);
  const {
    menuOpen, askOpen, searchOpen, searchQuery, activeSearchIndex, emailCopied, searchResults,
    setSearchQuery, setActiveSearchIndex, setAskOpen, setTheme,
    closePanels, openSearch, chooseSearch, toggleMenu, toggleAsk, copyEmail,
  } = useSiteChrome(searchEntries);

  useGSAP(() => {
    if (children || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const heroTimeline = gsap.timeline({ defaults: { ease: "power4.out" } })
      .from(".templateWord span", { opacity: 0, yPercent: 35, skewY: 8, duration: .9, stagger: .06 })
      .from(".templateEyebrow", { opacity: 0, y: 18, duration: .55 }, .18)
      .from(".templateHeroLine", { opacity: 0, yPercent: 70, duration: .9, stagger: .08 }, .25);
    heroTimeline.from(page.slug === "photos" ? ".templateHero .heroCta" : ".templateHeroIntro", { opacity: 0, y: 20, duration: .65 }, .6);
    if (page.slug !== "awards" && page.slug !== "about" && page.slug !== "photos" && page.slug !== "tools" && page.slug !== "travel") {
      gsap.from(".templateCard", {
        scrollTrigger: { trigger: ".templateCardsRoot", start: "top 82%" },
        opacity: 0, y: 48, duration: .85, stagger: .07, ease: "power4.out",
      });
    }
    if (page.slug === "tools") {
      gsap.from(".toolsGroup", {
        scrollTrigger: { trigger: ".toolsDirectory", start: "top 84%" },
        opacity: 0, y: 42, duration: .8, stagger: .1, ease: "power4.out",
      });
    }
    if (page.slug === "photos") {
      gsap.from(".photosFeature", {
        scrollTrigger: { trigger: ".photosFeature", start: "top 82%" },
        opacity: 0, y: 72, duration: 1.05, ease: "power4.out",
      });
      gsap.from(".photosEditorialCard", {
        scrollTrigger: { trigger: ".photosEditorial", start: "top 82%" },
        opacity: 0, y: 54, duration: .9, stagger: .1, ease: "power4.out",
      });
    }

    gsap.timeline({
      scrollTrigger: {
        trigger: ".templateFooter",
        start: "top 84%",
        once: true,
      },
      defaults: { ease: "power4.out" },
    })
      .from(".templateFooter .overline", { opacity: 0, y: 22, duration: .55 })
      .from(".templateFooter h2", { opacity: 0, y: 58, skewY: 3, duration: .95 }, .08)
      .from(".templateEmail", { opacity: 0, duration: .75 }, .28)
      .from(".templateFooter nav", { opacity: 0, y: 24, duration: .65 }, .44)
      .from(".templateFooter > p", { opacity: 0, y: 16, duration: .5 }, .52);
  }, { scope: rootRef });

  const renderTemplateCard = (item: TemplateItem, index: number) => (
    <article className={`templateCard templateTone-${item.tone}${revealLabel ? " revealViewScope" : ""}`} id={`item-${index + 1}`} key={`${item.title}-${index}`}>
      <div className={`templateMedia${item.media ? " templateMedia-project" : ""}`} aria-hidden={item.media ? undefined : true}>
        {item.media ? <TemplateProjectMedia media={item.media} priority={page.slug === "work" && index < 2} /> : <span className="templateShape" />}
        <span className="templateIndex">{String(page.slug === "work" ? item.projectNumber : index + 1).padStart(2, "0")}</span>
        {item.meta ? <span className="templateBadge">{item.meta}</span> : null}
      </div>
      <div className="templateCardCopy">
        <p className="overline">{item.eyebrow}</p>
        <h3>{item.title}</h3>
        <p>{item.detail}</p>
        {revealLabel
          ? <RevealButton
              href={`/${page.slug}#item-${index + 1}`}
              title={item.title}
              label={revealLabel}
              onClick={page.slug === "work" ? (event) => {
                closePanels();
                if (item.projectNumber) projectDetail.openProject(item.projectNumber, event.currentTarget);
              } : undefined}
            />
          : <i><ArrowIcon /></i>}
      </div>
    </article>
  );

  let workItemOffset = 0;

  return (
    <main ref={rootRef} className={`templateRoot template-${page.layout}`} id="top">
      <CursorFollower />

      <a className="cornerControl identityPill" href="/" data-cursor="grow">
        <ProfileAvatar className="avatarArt" />
        <span>{siteContent.identity.name}</span>
      </a>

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

      <button className="cornerControl themeControl" type="button" onClick={() => setTheme((value) => value === "light" ? "dark" : "light")} aria-label="Toggle theme">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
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

      {children ?? <>
      <section className="templateHero" aria-labelledby="page-title">
        <div className="templateWord" aria-hidden="true">
          {Array.from(page.backgroundWord).map((letter, index) => <span key={`${letter}-${index}`}>{letter}</span>)}
        </div>
        <div className="templateHeroContent">
          <p className="templateEyebrow overline">{page.eyebrow}</p>
          <h1 id="page-title">
            {page.title.map((line) => <span className="templateHeroClip" key={line}><span className="templateHeroLine">{line}</span></span>)}
          </h1>
          {page.slug === "photos" ? (
            <div className="heroCta">
              <SplitButton
                className="heroSplitButton"
                label="View the archive"
                width="158px"
                onClick={() => document.querySelector("#photo-archive")?.scrollIntoView({ behavior: "smooth" })}
              />
            </div>
          ) : (
            <>
              <p className="templateHeroIntro">{page.intro}</p>
              <button className="searchHint" type="button" onClick={openSearch}><span>Spotlight search</span><kbd>/</kbd></button>
            </>
          )}
        </div>
      </section>

      <section className={`templateContent${page.slug === "awards" ? " templateContent-awards" : ""}${page.slug === "about" ? " templateContent-about" : ""}${page.slug === "photos" ? " templateContent-photos" : ""}${page.slug === "tools" ? " templateContent-tools" : ""}${page.slug === "travel" ? " templateContent-travel" : ""}`} id="content">
        {page.slug !== "awards" && page.slug !== "about" && page.slug !== "photos" && page.slug !== "tools" && page.slug !== "travel" ? (
          <header className="templateSectionHead">
            <p className="overline">{page.sectionLabel}</p>
            <h2>{page.sectionTitle.split("\n").map((line) => <span key={line}>{line}</span>)}</h2>
            <p>{page.intro}</p>
          </header>
        ) : null}

        {page.slug === "work" ? (
          <div className="workCaseGroups templateCardsRoot">
            {workCaseGroupSizes.map((size, groupIndex) => {
              const startIndex = workItemOffset;
              const groupItems = page.items.slice(startIndex, startIndex + size);
              workItemOffset += size;
              const columns = size === 3 ? 3 : 2;

              return (
                <section className={`workCaseGroup workCaseGroup-${columns}`} aria-label={`Projects ${startIndex + 1} to ${startIndex + size}`} key={`work-group-${groupIndex}`}>
                  {groupItems.map((item, itemIndex) => renderTemplateCard(item, startIndex + itemIndex))}
                </section>
              );
            })}
          </div>
        ) : page.slug === "about" ? (
          <AboutContent />
        ) : page.slug === "awards" ? (
          <AwardsGrid />
        ) : page.slug === "photos" ? (
          <PhotosContent />
        ) : page.slug === "tools" ? (
          <ToolsContent />
        ) : page.slug === "travel" ? (
          <TravelContent />
        ) : (
          <div className={`templateGrid templateGrid-${page.layout} templateCardsRoot`}>
            {page.items.map((item, index) => renderTemplateCard(item, index))}
          </div>
        )}
      </section>

      <footer className="templateFooter">
        <div>
          <p className="overline">End of {page.label}</p>
          <h2>Have something<br />interesting in mind?</h2>
          <ContactEmailButton className="templateEmail" copied={emailCopied} onClick={copyEmail} />
        </div>
        <nav aria-label="Footer navigation">
          {siteNavigation.map((item) => <a className={item.href === `/${page.slug}` ? "isCurrent" : ""} href={item.href} key={item.href}>{item.label}</a>)}
        </nav>
        <p>© {new Date().getFullYear()} Mia Miao / Shanghai</p>
      </footer>
      </>}

      {page.slug === "work" ? (
        <ProjectDetailView
          project={projectDetail.activeProject}
          onClose={projectDetail.closeProject}
          onNavigate={projectDetail.navigateProject}
        />
      ) : null}

      <button
        className={`panelScrim${menuOpen || askOpen || searchOpen ? " isVisible" : ""}`}
        aria-label="Close overlay"
        aria-hidden={!(menuOpen || askOpen || searchOpen)}
        disabled={!(menuOpen || askOpen || searchOpen)}
        onClick={closePanels}
        tabIndex={menuOpen || askOpen || searchOpen ? 0 : -1}
      />

      <MenuPanel
        open={menuOpen}
        currentHref={`/${page.slug}`}
        eyebrow="Currently viewing"
        description={page.intro}
        onOpenSearch={openSearch}
        onClose={closePanels}
      />

      <AskMiaPanel open={askOpen} onClose={() => setAskOpen(false)} contextLabel={page.label} />

      <Spotlight
        open={searchOpen}
        query={searchQuery}
        results={searchResults}
        activeIndex={activeSearchIndex}
        placeholder="Search pages and this archive…"
        onQueryChange={setSearchQuery}
        onActiveIndexChange={setActiveSearchIndex}
        onSelect={chooseSearch}
        onClose={closePanels}
      />
    </main>
  );
}
