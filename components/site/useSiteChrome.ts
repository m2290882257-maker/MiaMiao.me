"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { PUBLIC_CONTACT_EMAIL } from "@/content/contact";
import { filterSearchEntries, type SiteSearchEntry } from "@/content/site-search";
import { siteNavigation } from "@/content/site-navigation";

function isTypingTarget(target: EventTarget | null) {
  return target instanceof HTMLInputElement
    || target instanceof HTMLTextAreaElement
    || target instanceof HTMLSelectElement
    || (target instanceof HTMLElement && target.isContentEditable);
}

export function useSiteChrome(searchEntries: readonly SiteSearchEntry[]) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [askOpen, setAskOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSearchIndex, setActiveSearchIndex] = useState(0);
  const [emailCopied, setEmailCopied] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [themeReady, setThemeReady] = useState(false);
  const searchResults = useMemo(() => filterSearchEntries(searchEntries, searchQuery), [searchEntries, searchQuery]);

  const closePanels = useCallback(() => {
    setMenuOpen(false);
    setAskOpen(false);
    setSearchOpen(false);
  }, []);

  const openSearch = useCallback(() => {
    setSearchOpen(true);
    setMenuOpen(false);
    setAskOpen(false);
  }, []);

  const chooseSearch = useCallback((href: string) => {
    if (href.startsWith("#")) {
      const target = document.querySelector(href);
      setSearchOpen(false);
      window.setTimeout(() => target?.scrollIntoView({ behavior: "smooth" }), 80);
      return;
    }
    window.location.href = href;
  }, []);

  const toggleMenu = useCallback(() => {
    setMenuOpen((value) => !value);
    setAskOpen(false);
    setSearchOpen(false);
  }, []);

  const toggleAsk = useCallback(() => {
    setAskOpen((value) => !value);
    setMenuOpen(false);
    setSearchOpen(false);
  }, []);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PUBLIC_CONTACT_EMAIL);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PUBLIC_CONTACT_EMAIL}`;
    }
  }, []);

  useEffect(() => {
    const stored = window.localStorage.getItem("mia-theme");
    const initial = stored === "dark" || stored === "light" ? stored : "light";
    setTheme(initial);
    document.documentElement.dataset.theme = initial;
    setThemeReady(true);
  }, []);

  useEffect(() => {
    if (!themeReady) return;
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("mia-theme", theme);
  }, [theme, themeReady]);

  useEffect(() => {
    setActiveSearchIndex(0);
  }, [searchQuery]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const typing = isTypingTarget(event.target);
      if (event.key === "/" && !typing) {
        event.preventDefault();
        openSearch();
        return;
      }

      const shortcutIndex = Number(event.key) - 1;
      if (!typing && (event.ctrlKey || event.metaKey) && event.altKey && siteNavigation[shortcutIndex]) {
        event.preventDefault();
        window.location.href = siteNavigation[shortcutIndex].href;
        return;
      }
      if (event.key.toLowerCase() === "m" && !typing && !searchOpen) {
        toggleMenu();
        return;
      }
      if (event.key === "Escape") {
        closePanels();
        return;
      }
      if (!searchOpen) return;
      if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveSearchIndex((value) => searchResults.length ? (value + 1) % searchResults.length : 0);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveSearchIndex((value) => searchResults.length ? (value - 1 + searchResults.length) % searchResults.length : 0);
      } else if (event.key === "Enter" && searchResults[activeSearchIndex]) {
        event.preventDefault();
        chooseSearch(searchResults[activeSearchIndex].href);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeSearchIndex, chooseSearch, closePanels, openSearch, searchOpen, searchResults, toggleMenu]);

  useEffect(() => {
    document.body.style.overflow = menuOpen || askOpen || searchOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [askOpen, menuOpen, searchOpen]);

  return {
    menuOpen,
    askOpen,
    searchOpen,
    searchQuery,
    activeSearchIndex,
    emailCopied,
    theme,
    searchResults,
    setSearchQuery,
    setActiveSearchIndex,
    setAskOpen,
    setTheme,
    closePanels,
    openSearch,
    chooseSearch,
    toggleMenu,
    toggleAsk,
    copyEmail,
  };
}
