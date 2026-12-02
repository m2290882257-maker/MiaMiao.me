import { DISPLAY_CONTACT_EMAIL, PUBLIC_CONTACT_EMAIL } from "@/content/contact";

function ArrowIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>;
}

export function ContactEmailButton({
  className,
  copied,
  onClick,
}: {
  className: string;
  copied: boolean;
  onClick: () => void;
}) {
  return (
    <button
      className={`${className}${copied ? " isCopied" : ""}`}
      type="button"
      onClick={onClick}
      aria-label={copied ? `${PUBLIC_CONTACT_EMAIL} copied to clipboard` : `Copy ${PUBLIC_CONTACT_EMAIL}`}
      data-cursor="grow"
    >
      <span className="contactEmailViewport" aria-hidden="true">
        <span className="contactEmailTrack">
          <span>{DISPLAY_CONTACT_EMAIL}</span>
          <span>{PUBLIC_CONTACT_EMAIL}</span>
          <span>Copied to clipboard</span>
        </span>
      </span>
      <i>{copied ? "✓" : <ArrowIcon />}</i>
    </button>
  );
}
