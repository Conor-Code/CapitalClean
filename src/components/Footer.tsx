import Link from "next/link";
import { NAV_LINKS, SERVICES, BUSINESS } from "@/lib/site";
import { Logo } from "@/components/Logo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-steel/60 bg-color-navy">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo className="h-8 w-auto" />
            <p className="mt-4 max-w-xs text-sm text-black">
              {BUSINESS.tagline} delivering audit compliance, preventative maintenance, and commercial cleaning services.
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-sm font-bold uppercase tracking-wider text-black">
              Company
            </h2>
            <ul className="mt-4 space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-black transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-black">
              Services
            </h2>
            <ul className="mt-4 space-y-2">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="text-sm text-black transition-colors hover:text-accent"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-black">
              Get in touch
            </h2>
            <address className="mt-4 space-y-2 text-sm not-italic text-black">
              <p>
                <a
                  href={BUSINESS.phoneHref}
                  className="transition-colors hover:text-accent"
                >
                  {BUSINESS.phone}
                </a>
              </p>
              <p>
                <a
                  href={BUSINESS.emailHref}
                  className="transition-colors hover:text-accent"
                >
                  {BUSINESS.email}
                </a>
              </p>
              {BUSINESS.addressLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
              <p className="pt-2 text-black">{BUSINESS.hours}</p>
            </address>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-steel/60 pt-6 sm:flex-row">
          <p className="text-xs text-black">
            © {year} {BUSINESS.name} Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
