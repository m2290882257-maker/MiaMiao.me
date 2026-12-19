"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { getProjectDetail } from "@/content/project-details";

type DetailSource = "home" | "work";

type DetailHistoryState = {
  kind: "mia-project-detail";
  projectNumber: number;
  source: DetailSource;
  scrollY: number;
};

const sourceContentSelector = [
  ".hero",
  ".marqueeSection",
  ".projectSection",
  ".photoSection",
  ".siteFooter",
  ".templateHero",
  ".templateContent",
  ".templateFooter",
].join(",");

export function useProjectDetail(source: DetailSource) {
  const [activeNumber, setActiveNumber] = useState<number | null>(null);
  const activeNumberRef = useRef<number | null>(null);
  const originScrollRef = useRef(0);
  const triggerRef = useRef<HTMLElement | null>(null);
  const isOpen = activeNumber !== null;

  useEffect(() => {
    activeNumberRef.current = activeNumber;
  }, [activeNumber]);

  const openProject = useCallback((projectNumber: number, trigger: HTMLElement) => {
    if (!getProjectDetail(projectNumber)) return;

    if (activeNumberRef.current !== null) {
      window.history.replaceState(
        { ...window.history.state, kind: "mia-project-detail", projectNumber, source },
        "",
        window.location.href,
      );
      setActiveNumber(projectNumber);
      return;
    }

    originScrollRef.current = window.scrollY;
    triggerRef.current = trigger;
    const state: DetailHistoryState = {
      kind: "mia-project-detail",
      projectNumber,
      source,
      scrollY: originScrollRef.current,
    };
    window.history.pushState(state, "", window.location.href);
    setActiveNumber(projectNumber);
  }, [source]);

  const closeProject = useCallback(() => {
    if ((window.history.state as Partial<DetailHistoryState> | null)?.kind === "mia-project-detail") {
      window.history.back();
    } else {
      setActiveNumber(null);
    }
  }, []);

  const navigateProject = useCallback((projectNumber: number) => {
    if (!getProjectDetail(projectNumber)) return;
    window.history.replaceState(
      { ...window.history.state, kind: "mia-project-detail", projectNumber, source },
      "",
      window.location.href,
    );
    setActiveNumber(projectNumber);
  }, [source]);

  useEffect(() => {
    const handlePopState = () => {
      const state = window.history.state as Partial<DetailHistoryState> | null;
      if (state?.kind === "mia-project-detail" && state.source === source && state.projectNumber && getProjectDetail(state.projectNumber)) {
        originScrollRef.current = state.scrollY ?? 0;
        setActiveNumber(state.projectNumber);
      } else {
        setActiveNumber(null);
      }
    };
    handlePopState();
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [source]);

  useEffect(() => {
    if (!isOpen) return;

    const body = document.body;
    const previousBody = {
      position: body.style.position,
      top: body.style.top,
      width: body.style.width,
      overflow: body.style.overflow,
    };
    const sourceNodes = Array.from(document.querySelectorAll<HTMLElement>(sourceContentSelector));
    const previousNodes = sourceNodes.map((node) => ({
      node,
      inert: node.inert,
      ariaHidden: node.getAttribute("aria-hidden"),
    }));

    document.documentElement.dataset.projectDetail = "open";
    body.style.position = "fixed";
    body.style.top = `-${originScrollRef.current}px`;
    body.style.width = "100%";
    body.style.overflow = "hidden";
    sourceNodes.forEach((node) => {
      node.inert = true;
      node.setAttribute("aria-hidden", "true");
    });

    return () => {
      delete document.documentElement.dataset.projectDetail;
      body.style.position = previousBody.position;
      body.style.top = previousBody.top;
      body.style.width = previousBody.width;
      body.style.overflow = previousBody.overflow;
      previousNodes.forEach(({ node, inert, ariaHidden }) => {
        node.inert = inert;
        if (ariaHidden === null) node.removeAttribute("aria-hidden");
        else node.setAttribute("aria-hidden", ariaHidden);
      });
      window.scrollTo(0, originScrollRef.current);
      window.requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true }));
    };
  }, [isOpen]);

  return {
    activeProject: getProjectDetail(activeNumber),
    openProject,
    closeProject,
    navigateProject,
  };
}

