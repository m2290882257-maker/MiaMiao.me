import { type CSSProperties } from "react";

export function RollingLabel({ label }: { label: string }) {
  const letters = Array.from(label);
  const renderRow = (key: string) => letters.map((letter, index) => (
    <span className="rollingLetter" style={{ "--letter-index": index } as CSSProperties} key={`${key}-${index}`}>
      {letter === " " ? "\u00A0" : letter}
    </span>
  ));

  return (
    <span className="rollingLabel" aria-hidden="true">
      <span className="rollingRow rollingRowCurrent">{renderRow("current")}</span>
      <span className="rollingRow rollingRowNext">{renderRow("next")}</span>
    </span>
  );
}
