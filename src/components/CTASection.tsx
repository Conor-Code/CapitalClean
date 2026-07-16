import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import { BUSINESS } from "@/lib/site";

export function CTASection({
  title = "Ready to get started?",
  body = "Tell us about your site and we'll put together a fixed-price contract built around your operation.",
  primaryHref = "/contact",
  primaryLabel = "Request a quote",
}: {
  title?: string;
  body?: string;
  primaryHref?: string;
  primaryLabel?: string;
}) {
  return (
    <section className="bg-accent">
      <Container className="py-14 sm:py-16">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-extrabold uppercase tracking-tight text-white sm:text-4xl">
              {title}
            </h2>
            <p className="mt-3 text-lg font-medium text-white/90">{body}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-shrink-0">
            <Button
              href={primaryHref}
              variant="secondary"
              className="border-white bg-white text-black hover:border-white hover:bg-navy hover:text-accent-dark focus-visible:ring-offset-accent focus-visible:ring-white"
            >
              {primaryLabel}
            </Button>
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center justify-center rounded-sm border border-white px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-white hover:text-accent-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-accent focus-visible:ring-white"
            >
              Call {BUSINESS.phone}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
