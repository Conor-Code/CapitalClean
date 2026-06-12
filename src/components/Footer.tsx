import Link from "next/link";
import { NAV_LINKS, SERVICES, BUSINESS } from "@/lib/site";
import { Logo } from "@/components/Logo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-steel/60 bg-charcoal-light">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo className="h-8 w-auto" />
            <p className="mt-4 max-w-xs text-sm text-ash">
              {BUSINESS.tagline} Commercial warehouse cleaning and grounds
              maintenance on a schedule you can set your clock by.
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-sm font-bold uppercase tracking-wider text-bone">
              Company
            </h2>
            <ul className="mt-4 space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ash transition-colors hover:text-safety"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-bone">
              Services
            </h2>
            <ul className="mt-4 space-y-2">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="text-sm text-ash transition-colors hover:text-safety"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-bone">
              Get in touch
            </h2>
            <address className="mt-4 space-y-2 text-sm not-italic text-ash">
              <p>
                <a
                  href={BUSINESS.phoneHref}
                  className="transition-colors hover:text-safety"
                >
                  {BUSINESS.phone}
                </a>
              </p>
              <p>
                <a
                  href={BUSINESS.emailHref}
                  className="transition-colors hover:text-safety"
                >
                  {BUSINESS.email}
                </a>
              </p>
              {BUSINESS.addressLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
              <p className="pt-2 text-ash/80">{BUSINESS.hours}</p>
            </address>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-steel/60 pt-6 sm:flex-row">
          <p className="text-xs text-ash">
            © {year} {BUSINESS.name} Ltd. All rights reserved.
          </p>
          <p className="text-xs text-ash">
            Fully insured · DBS-checked team · Registered in England &amp; Wales
          </p>
        </div>
      </div>
    </footer>
  );
}
