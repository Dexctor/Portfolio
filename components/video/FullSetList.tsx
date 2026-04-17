"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FullSetItem } from "@/lib/data";

export default function FullSetList({ items }: { items: FullSetItem[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const rows = ref.current.querySelectorAll<HTMLElement>(".fs-row");
    rows.forEach((row, i) => {
      gsap.fromTo(
        row,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          delay: i * 0.05,
          scrollTrigger: {
            trigger: row,
            start: "top 92%",
            toggleActions: "play none none none",
          },
        }
      );
    });
    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [items.length]);

  return (
    <div ref={ref} className="divide-y divide-[var(--border)]">
      {items.map((item, i) => (
        <Row key={item.id} item={item} index={i} />
      ))}
    </div>
  );
}

function Row({ item, index }: { item: FullSetItem; index: number }) {
  const rowRef = useRef<HTMLAnchorElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);

  const onEnter = () => {
    if (rowRef.current)
      gsap.to(rowRef.current, {
        backgroundColor: "#111111",
        duration: 0.3,
      });
    if (lineRef.current)
      gsap.to(lineRef.current, { width: 2, duration: 0.3, ease: "power3.out" });
  };
  const onLeave = () => {
    if (rowRef.current)
      gsap.to(rowRef.current, {
        backgroundColor: "rgba(0,0,0,0)",
        duration: 0.3,
      });
    if (lineRef.current)
      gsap.to(lineRef.current, { width: 0, duration: 0.3, ease: "power3.out" });
  };

  return (
    <a
      ref={rowRef}
      href={item.youtubeUrl}
      target="_blank"
      rel="noreferrer noopener"
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className="fs-row relative block px-6 py-8"
    >
      <span
        ref={lineRef}
        aria-hidden
        className="absolute left-0 top-0 h-full"
        style={{ width: 0, background: "var(--accent)" }}
      />
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-2 md:flex-row md:items-baseline md:gap-8">
          <span
            className="tabular-nums"
            style={{
              fontSize: 13,
              color: "var(--text-tertiary)",
              fontWeight: 300,
              minWidth: 32,
            }}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <div>
            <div
              style={{
                fontSize: 18,
                fontWeight: 500,
                color: "var(--text-primary)",
              }}
            >
              {item.title}
            </div>
            <div
              className="mt-1"
              style={{
                fontSize: 13,
                fontWeight: 300,
                color: "var(--text-secondary)",
              }}
            >
              {item.client} · {item.duration}
            </div>
          </div>
        </div>
        <span
          className="uppercase transition-colors"
          style={{
            fontSize: 12,
            letterSpacing: "0.15em",
            fontWeight: 300,
            color: "var(--text-secondary)",
          }}
        >
          Youtube ↗
        </span>
      </div>
    </a>
  );
}
