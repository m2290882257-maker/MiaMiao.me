"use client";

import { type CSSProperties, useRef } from "react";
import { siteNavigation } from "@/content/site-navigation";
import { MenuPhotoCarousel } from "@/components/MenuPhotoCarousel";
import { RollingLabel } from "@/components/site/RollingLabel";
import { useModalFocus } from "@/components/site/useModalFocus";

type MenuPanelProps = {
  open: boolean;
  currentHref: string;
  eyebrow: string;
  description: string;
  onOpenSearch: () => void;
  onClose: () => void;
};

export function MenuPanel({ open, currentHref, eyebrow, description, onOpenSearch, onClose }: MenuPanelProps) {
  const panelRef = useRef<HTMLElement>(null);
  useModalFocus({ open, dialogRef: panelRef, onClose });

  return (
    <aside className={`menuPanel${open ? " isOpen" : ""}`} ref={panelRef} role="dialog" aria-modal="true" aria-label="Site menu" aria-hidden={!open}>
      <div className="menuFeature">
        <p className="overline">{eyebrow}</p>
        <MenuPhotoCarousel />
        <p>{description}</p>
        <button className="menuSearchButton" type="button" onClick={onOpenSearch}><span>Search everything</span><kbd>/</kbd></button>
      </div>
      <nav className="menuPages" aria-label="Primary navigation">
        <ol>
          {siteNavigation.map((item, index) => {
            const isCurrent = item.href === currentHref;
            return (
              <li className={isCurrent ? "isCurrent" : ""} key={item.href} style={{ "--item-index": index } as CSSProperties}>
                <a href={item.href} aria-current={isCurrent ? "page" : undefined} aria-keyshortcuts={`Control+Alt+${index + 1}`} data-cursor="grow" onClick={onClose}>
                  <span className="menuPageLabel"><span className="srOnly">{item.label}</span><RollingLabel label={item.label} /></span>
                  <span className="menuShortcut" aria-hidden="true"><kbd>Ctrl</kbd><kbd>Alt</kbd><kbd>{index + 1}</kbd></span>
                </a>
              </li>
            );
          })}
        </ol>
      </nav>
    </aside>
  );
}
