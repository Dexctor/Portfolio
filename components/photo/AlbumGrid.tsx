"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Album } from "@/lib/data";

export default function AlbumGrid({ albums }: { albums: Album[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const cards = ref.current.querySelectorAll<HTMLElement>(".album-card");
    cards.forEach((c, i) => {
      gsap.fromTo(
        c,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          delay: (i % 2) * 0.12,
          scrollTrigger: {
            trigger: c,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        }
      );
    });
    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [albums.length]);

  return (
    <div ref={ref} className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {albums.map((album) => (
        <AlbumCard key={album.slug} album={album} />
      ))}
    </div>
  );
}

function AlbumCard({ album }: { album: Album }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);

  const onEnter = () => {
    if (imgRef.current)
      gsap.to(imgRef.current, { scale: 1.05, duration: 0.6, ease: "power3.out" });
    if (overlayRef.current)
      gsap.to(overlayRef.current, { opacity: 0.85, duration: 0.4 });
    if (lineRef.current)
      gsap.to(lineRef.current, { width: 60, duration: 0.4, ease: "power3.out" });
  };
  const onLeave = () => {
    if (imgRef.current)
      gsap.to(imgRef.current, { scale: 1, duration: 0.6, ease: "power3.out" });
    if (overlayRef.current)
      gsap.to(overlayRef.current, { opacity: 0.6, duration: 0.4 });
    if (lineRef.current)
      gsap.to(lineRef.current, { width: 0, duration: 0.3, ease: "power3.out" });
  };

  return (
    <Link
      ref={ref}
      href={`/photos/${album.slug}`}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className="album-card group relative block aspect-[3/2] overflow-hidden"
    >
      <div
        ref={imgRef}
        className="absolute inset-0"
        style={{
          background: `linear-gradient(135deg, #0A0A0A, #1a1a2e, #0A0A0A)`,
        }}
      />
      <div
        ref={overlayRef}
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.8) 100%)",
          opacity: 0.6,
        }}
      />
      <div className="absolute inset-0 flex flex-col justify-end gap-2 p-8">
        <span
          ref={lineRef}
          aria-hidden
          className="inline-block h-px"
          style={{ width: 0, background: "var(--accent)" }}
        />
        <h3
          className="uppercase"
          style={{
            fontSize: "clamp(20px, 2.4vw, 28px)",
            fontWeight: 500,
            letterSpacing: "0.05em",
            color: "var(--text-primary)",
          }}
        >
          {album.title}
        </h3>
        <span
          className="uppercase tabular-nums"
          style={{
            fontSize: 12,
            letterSpacing: "0.15em",
            fontWeight: 300,
            color: "var(--text-secondary)",
          }}
        >
          {album.count} photos
        </span>
      </div>
    </Link>
  );
}
