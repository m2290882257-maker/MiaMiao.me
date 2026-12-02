"use client";

import { type MouseEventHandler } from "react";
import { RollingLabel } from "@/components/site/RollingLabel";

type RevealButtonProps = {
  href?: string;
  title: string;
  label?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
};

function RightArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 18l6-6M13 6l6 6" />
    </svg>
  );
}

function RevealButtonContent({ label }: { label: string }) {
  return (
    <>
      <span className="revealViewBridge" aria-hidden="true" />
      <span className="revealViewPill">
        <span className="srOnly">{label}</span>
        <RollingLabel label={label} />
      </span>
      <span className="revealViewDisc" aria-hidden="true"><RightArrowIcon /></span>
    </>
  );
}

export function RevealButton({ href, title, label = "View", onClick }: RevealButtonProps) {
  const commonProps = {
    className: "revealViewButton",
    "aria-label": `${label}: ${title}`,
    "data-cursor": "grow",
  } as const;

  if (onClick) {
    return (
      <button {...commonProps} type="button" onClick={onClick}>
        <RevealButtonContent label={label} />
      </button>
    );
  }

  return (
    <a {...commonProps} href={href ?? "#"}>
      <RevealButtonContent label={label} />
    </a>
  );
}
