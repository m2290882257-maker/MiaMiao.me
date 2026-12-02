"use client";

import { type CSSProperties } from "react";
import { RollingLabel } from "@/components/site/RollingLabel";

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

export function SplitButton({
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
