"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "@/components/Logo";

const LINKS = [
  { href: "#services", label: "What we do" },
  { href: "#our-work", label: "Our work" },
  { href: "#contact", label: "Contact" },
];

export function ResidentialNavbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-steel/60 bg-navy/95 backdrop-blur supports-[backdrop-filter]:bg-navy/80">
      <nav
        aria-label="Residential"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <Link
          href="/residential"
          aria-label="CapitalClean residential home"
          className="flex items-center gap-2 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          onClick={() => setOpen(false)}
        >
          <Logo className="h-8 w-auto" />
        </Link>

        {/* Desktop */}
        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-sm px-3 py-2 text-sm font-semibold uppercase tracking-wide text-bone/80 transition-colors hover:text-bone focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/"
            className="inline-flex items-center rounded-sm border border-accent px-4 py-2 text-sm font-bold uppercase tracking-wide text-accent transition-colors hover:bg-accent hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            Commercial
          </Link>
          <a
            href="#contact"
            className="inline-flex items-center rounded-sm bg-accent px-4 py-2 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-accent-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-navy focus-visible:ring-accent"
          >
            Get a quote
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-sm p-2 text-bone md:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          aria-expanded={open}
          aria-controls="residential-mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">
            {open ? "Close main menu" : "Open main menu"}
          </span>
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d={
                open
                  ? "M6 18 18 6M6 6l12 12"
                  : "M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5"
              }
            />
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        id="residential-mobile-menu"
        hidden={!open}
        className="border-t border-steel/60 bg-navy md:hidden"
      >
        <ul className="space-y-1 px-4 py-4">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-sm px-3 py-3 text-base font-semibold uppercase tracking-wide text-bone/80 transition-colors hover:bg-navy-light hover:text-bone focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="block rounded-sm border border-accent px-3 py-3 text-center text-base font-bold uppercase tracking-wide text-accent"
            >
              Commercial
            </Link>
          </li>
          <li className="pt-1">
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="block rounded-sm bg-accent px-3 py-3 text-center text-base font-bold uppercase tracking-wide text-white transition-colors hover:bg-accent-dark"
            >
              Get a quote
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}