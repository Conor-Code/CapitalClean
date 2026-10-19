"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Logo = {
  name: string;
  src?: string;
};

// Placeholder clients — swap in real names and add `src` once you have the logo files.
const LOGOS: Logo[] = [
    { name: "Coll-8", src: "/logos/coll-8.png" },
    { name: "Euro Car Parts", src: "/logos/eurocarparts.png" },
    { name: "Expeditors", src: "/logos/Expeditors.png" },
    { name: "Parcel Motel", src: "/logos/parcelmotel.png" },
    { name: "Prosper Fingal", src: "/logos/prosperfingal.png" },
    { name: "Sanbra Fyffe", src: "/logos/SANBRA.png" },
    { name: "UPS", src: "/logos/UPS.png" },


];

type LogoMarqueeProps = {
  title?: string;
  logos?: Logo[];
  /** Seconds for one full loop — higher is slower. */
  speed?: number;
  /** Milliseconds to wait after a swipe before auto-scrolling starts again. */
  resumeDelay?: number;
};

export function LogoMarquee({
  title = "",
  logos = LOGOS,
  speed = 40,
  resumeDelay = 2000,
}: LogoMarqueeProps) {
  const trackRef = useRef<HTMLUListElement>(null);

  // Mutable animation state kept in a ref so updates don't cause re-renders.
  const state = useRef({
    offset: 0, // how far the track has moved left, in px
    loopWidth: 0, // width of one copy of the logo list
    hovering: false,
    dragging: false,
    pointerId: -1,
    lastX: 0,
    lastMoveTime: 0,
    velocity: 0, // px per ms, used for the "flick" momentum after a swipe
    resumeAt: 0, // time when auto-scroll is allowed to start again
  });

  const [copies, setCopies] = useState(2);
    const items = Array.from({ length: copies }, () => logos).flat();

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const s = state.current;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const viewport = track.parentElement!;

    const measure = () => {
    s.loopWidth = track.scrollWidth / copies;
    if (s.loopWidth <= 0) return;
    const needed = Math.max(2, Math.ceil(viewport.clientWidth / s.loopWidth) + 1);
    if (needed !== copies) setCopies(needed);
    };
    measure();
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(track);
    resizeObserver.observe(viewport);

    let frame = 0;
    let last = performance.now();

    const tick = (now: number) => {
      // Clamp so returning to a background tab doesn't cause a big jump.
      const dt = Math.min(now - last, 50);
      last = now;

      if (!s.dragging) {
        if (Math.abs(s.velocity) > 0.01) {
          // Glide on after a flick, slowing down with friction.
          s.offset += s.velocity * dt;
          s.velocity *= Math.pow(0.95, dt / 16);
        } else {
          s.velocity = 0;
          const autoScroll =
            !reduceMotion && !s.hovering && now >= s.resumeAt;
          if (autoScroll && s.loopWidth > 0) {
            s.offset += (s.loopWidth / (speed * 1000)) * dt;
          }
        }
      }

      if (s.loopWidth > 0) {
        s.offset = ((s.offset % s.loopWidth) + s.loopWidth) % s.loopWidth;
      }
      track.style.transform = `translate3d(${-s.offset}px, 0, 0)`;

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
    };
  }, [speed, copies]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const s = state.current;
    s.dragging = true;
    s.pointerId = e.pointerId;
    s.lastX = e.clientX;
    s.lastMoveTime = e.timeStamp;
    s.velocity = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = state.current;
    if (!s.dragging || e.pointerId !== s.pointerId) return;
    const dx = e.clientX - s.lastX;
    const dt = Math.max(e.timeStamp - s.lastMoveTime, 1);
    s.offset -= dx;
    s.velocity = Math.max(-3, Math.min(3, -dx / dt));
    s.lastX = e.clientX;
    s.lastMoveTime = e.timeStamp;
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = state.current;
    if (!s.dragging || e.pointerId !== s.pointerId) return;
    s.dragging = false;
    // If the finger/mouse was held still before letting go, don't fling.
    if (e.timeStamp - s.lastMoveTime > 100) s.velocity = 0;
    s.resumeAt = performance.now() + resumeDelay;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <section
      aria-labelledby="clients-heading"
      className="bg-navy py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2
          id="clients-heading"
          className="text-center text-xs font-semibold uppercase tracking-wider text-steel sm:text-sm"
        >
          {title}
        </h2>
      </div>

      {/* Drag area. touch-pan-y lets phones still scroll the page up and down,
          while left/right swipes move the logos. The mask fades the edges. */}
      <div
        className="relative mt-8 cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") state.current.hovering = true;
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") state.current.hovering = false;
        }}
      >
        <ul ref={trackRef} className="flex w-max will-change-transform">
          {items.map((logo, index) => {
            const isDuplicate = index >= logos.length;
            return (
              <li
                key={`${logo.name}-${index}`}
                aria-hidden={isDuplicate || undefined}
                className="flex shrink-0 items-center px-6 sm:px-10"
              >
                {logo.src ? (
                  <Image
                    src={logo.src}
                    alt={isDuplicate ? "" : logo.name}
                    width={320}
                    height={160}
                    draggable={false}
                    loading="eager"
                    className="pointer-events-auto h-24 w-auto object-contain transition duration-300 hover:opacity-100 hover:grayscale-0 [@media(hover:hover)]:opacity-70 [@media(hover:hover)]:grayscale"
                  />
                ) : (
                  <div className="flex h-14 w-40 items-center justify-center rounded-md border border-dashed border-ash text-sm font-semibold text-steel transition duration-300 hover:border-accent hover:text-accent hover:opacity-100 [@media(hover:hover)]:opacity-70">
                    {logo.name}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
