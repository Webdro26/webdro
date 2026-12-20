import type { ReactNode } from "react";

export default function SectionHeading({ label, title, text, light = false }: { label: string; title: ReactNode; text?: string; light?: boolean }) {
  return <div className={`section-heading ${light ? "light" : ""}`}>
    <span className="eyebrow">{label}</span>
    <div><h2>{title}</h2>{text && <p>{text}</p>}</div>
  </div>;
}
