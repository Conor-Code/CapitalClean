import type { ReactNode } from "react";
import { Container } from "@/components/Container";

type SectionProps = {
  children: ReactNode;
  id?: string;
  className?: string;
  /** Background variant for alternating section bands. */
  tone?: "dark" | "darker" | "panel";
  "aria-labelledby"?: string;
};

const TONES: Record<NonNullable<SectionProps["tone"]>, string> = {
  dark: "bg-navy",
  darker: "bg-navy-light",
  panel: "bg-navy-panel",
};

export function Section({
  children,
  id,
  className = "",
  tone = "dark",
  ...rest
}: SectionProps) {
  return (
    <section
      id={id}
      className={`py-16 sm:py-20 lg:py-24 ${TONES[tone]} ${className}`}
      {...rest}
    >
      <Container>{children}</Container>
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-accent">
      <span aria-hidden className="h-px w-6 bg-accent" />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  id,
  centered = false,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  id?: string;
  centered?: boolean;
}) {
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2
        id={id}
        className="mt-4 text-3xl font-extrabold uppercase tracking-tight text-black sm:text-4xl"
      >
        {title}
      </h2>
      {intro ? <p className="mt-4 text-lg text-black">{intro}</p> : null}
    </div>
  );
}
