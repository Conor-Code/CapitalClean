import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import { BUSINESS } from "@/lib/site";

export function CTASection({
  title = "Ready for cleaning that turns up on schedule?",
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
    <section className="bg-safety">
      <Container className="py-14 sm:py-16">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-extrabold uppercase tracking-tight text-charcoal sm:text-4xl">
              {title}
            </h2>
            <p className="mt-3 text-lg font-medium text-charcoal/80">{body}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-shrink-0">
            <Button
              href={primaryHref}
              variant="secondary"
              className="border-charcoal bg-charcoal text-bone hover:border-charcoal hover:bg-charcoal/90 hover:text-safety"
            >
              {primaryLabel}
            </Button>
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center justify-center rounded-sm border border-charcoal px-6 py-3 text-sm font-bold uppercase tracking-wide text-charcoal transition-colors hover:bg-charcoal hover:text-safety focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-safety focus-visible:ring-charcoal"
            >
              Call {BUSINESS.phone}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
