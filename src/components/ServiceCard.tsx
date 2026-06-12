import Link from "next/link";
import Image from "next/image";
import type { Service } from "@/lib/site";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-md border border-steel/60 bg-charcoal-light transition-colors hover:border-safety/70">
      <div className="relative aspect-[4/3] overflow-hidden bg-charcoal-lighter">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold uppercase tracking-tight text-bone">
          {service.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-ash">
          {service.short}
        </p>
        <Link
          href={`/services#${service.slug}`}
          className="mt-5 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-safety transition-colors hover:text-safety-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-safety"
        >
          Learn more
          <span aria-hidden>→</span>
          <span className="sr-only">about {service.title}</span>
        </Link>
      </div>
    </article>
  );
}
