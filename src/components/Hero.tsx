import type { ReactNode } from "react";
import { Container } from "@/components/Container";
import { Eyebrow } from "@/components/Section";
import { Button } from "@/components/Button";

type HeroAction = { href: string; label: string; variant?: "primary" | "secondary" };

export function Hero({
  eyebrow,
  title,
  highlight,
  subtitle,
  actions,
  image,
  size = "lg",
  children,
}: {
  eyebrow?: string;
  title: string;
  highlight?: string;
  subtitle?: ReactNode;
  actions?: HeroAction[];
  image?: ReactNode;
  size?: "lg" | "sm";
  children?: ReactNode;
}) {
  const padding = size === "lg" ? "py-24 sm:py-32 lg:py-40" : "py-16 sm:py-20";

  return (
    <div className="relative overflow-hidden border-b border-steel/60 bg-navy">
      {/* Industrial diagonal hazard accent */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, var(--color-accent) 0, var(--color-accent) 2px, transparent 2px, transparent 22px)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-accent/10 blur-3xl"
      />
      <Container className={`relative ${padding}`}>
        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* Left column */}
          <div className="max-w-3xl">
          {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
          <h1 className="mt-5 text-4xl font-black uppercase leading-[1.05] tracking-tight text-bone sm:text-5xl lg:text-6xl">
            {title}
            {highlight ? <span className="text-accent"> {highlight}</span> : null}
          </h1>
          {subtitle ? (
            <p className="mt-6 max-w-2xl text-lg text-black sm:text-xl">
              {subtitle}
            </p>
          ) : null}
          {actions && actions.length > 0 ? (
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              {actions.map((action) => (
                <Button
                  key={action.href + action.label}
                  href={action.href}
                  variant={action.variant ?? "primary"}
                >
                  {action.label}
                </Button>
              ))}
            </div>
          ) : null}
          {children}
          </div>
            {image ? (
            <div className="flex justify-center lg:justify-end">
              <div className="overflow-hidden rounded-xl shadow-2xl">
                {image}
              </div>
            </div>
            ) : null}
        </div>
      </Container>
    </div>
  );
}
