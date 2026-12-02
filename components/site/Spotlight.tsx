"use client";

import { useRef } from "react";
import type { SiteSearchEntry } from "@/content/site-search";
import { useModalFocus } from "@/components/site/useModalFocus";

function ArrowIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>;
}

export function Spotlight({
  open,
  query,
  results,
  activeIndex,
  placeholder,
  onQueryChange,
  onActiveIndexChange,
  onSelect,
  onClose,
}: {
  open: boolean;
  query: string;
  results: readonly SiteSearchEntry[];
  activeIndex: number;
  placeholder: string;
  onQueryChange: (query: string) => void;
  onActiveIndexChange: (index: number) => void;
  onSelect: (href: string) => void;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  useModalFocus({ open, dialogRef, initialFocusRef: inputRef, onClose });
  const activeId = results[activeIndex] ? `spotlight-option-${activeIndex}` : undefined;

  return (
    <section
      className={`spotlight${open ? " isOpen" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-hidden={!open}
      aria-label="Search Mia's portfolio"
      ref={dialogRef}
      tabIndex={-1}
    >
      <div className="spotlightInputWrap">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4 4" /></svg>
        <input
          ref={inputRef}
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder={placeholder}
          aria-label="Search"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls="spotlight-results"
          aria-activedescendant={activeId}
        />
        <kbd>Esc</kbd>
      </div>
      <div className="spotlightResults" id="spotlight-results" role="listbox">
        <div className="spotlightMeta"><span>{results.length} results</span><span>↑↓ Navigate · Enter Select</span></div>
        {results.length ? results.map((result, index) => (
          <button
            id={`spotlight-option-${index}`}
            className={index === activeIndex ? "isActive" : ""}
            type="button"
            role="option"
            aria-selected={index === activeIndex}
            onMouseEnter={() => onActiveIndexChange(index)}
            onClick={() => onSelect(result.href)}
            key={`${result.category}-${result.href}-${index}`}
          >
            <span className="searchCategory">{result.category}</span>
            <span className="searchResultCopy"><strong>{result.label}</strong><small>{result.detail}</small></span>
            <i><ArrowIcon /></i>
          </button>
        )) : <p className="searchEmpty">Nothing found. Try a page, project or contact.</p>}
      </div>
    </section>
  );
}
