import type { LucideIcon } from "lucide-react";

export function SectionHeader({
  eyebrow,
  title,
  text
}: {
  eyebrow?: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="section-header">
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2>{title}</h2>
      {text ? <p>{text}</p> : null}
    </div>
  );
}

export function Card({
  icon: Icon,
  title,
  children
}: {
  icon?: LucideIcon;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <article className="card">
      {Icon ? <Icon className="card-icon" size={22} aria-hidden="true" /> : null}
      <h3>{title}</h3>
      <p>{children}</p>
    </article>
  );
}

export function DisclosureBand() {
  return (
    <section className="disclosure-band" aria-label="Important disclosures">
      Independent partner desk, not official Deriv. Trading involves risk of loss. Not financial advice. Demo practice recommended. We may earn a commission if you sign up through our links.
    </section>
  );
}
