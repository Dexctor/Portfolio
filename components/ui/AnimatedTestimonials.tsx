"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

type Testimonial = { name: string; context: string; quote: string };

export default function AnimatedTestimonials({ items }: { items: Testimonial[] }) {
  const [idx, setIdx] = useState(0);
  const quoteRef = useRef<HTMLParagraphElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (quoteRef.current) {
      const words = quoteRef.current.querySelectorAll<HTMLElement>(".word");
      gsap.fromTo(
        words,
        { opacity: 0, y: 12, filter: "blur(4px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.5,
          ease: "power3.out",
          stagger: 0.03,
        }
      );
    }
    if (photoRef.current) {
      gsap.fromTo(
        photoRef.current,
        { scale: 0.92, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.6, ease: "power3.out" }
      );
    }
  }, [idx]);

  const current = items[idx];
  const words = current.quote.split(" ");

  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center gap-8 text-center">
      <div
        ref={photoRef}
        className="h-16 w-16 rounded-full"
        style={{
          background: `linear-gradient(${45 + idx * 45}deg, #1a1a2e, #16213e, #0A0A0A)`,
          border: "1px solid var(--border)",
        }}
      />
      <p
        ref={quoteRef}
        className="max-w-2xl"
        style={{
          fontSize: "clamp(18px, 2vw, 22px)",
          fontWeight: 300,
          lineHeight: 1.6,
          color: "var(--text-primary)",
        }}
      >
        {words.map((w, i) => (
          <span key={i} className="word inline-block pr-1">
            {w}
          </span>
        ))}
      </p>
      <div>
        <div
          className="uppercase"
          style={{
            fontSize: 13,
            letterSpacing: "0.15em",
            fontWeight: 500,
            color: "var(--text-primary)",
          }}
        >
          {current.name}
        </div>
        <div
          className="mt-1"
          style={{
            fontSize: 12,
            fontWeight: 300,
            color: "var(--text-secondary)",
          }}
        >
          {current.context}
        </div>
      </div>

      <div className="mt-4 flex gap-2">
        {items.map((_, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            aria-label={`Témoignage ${i + 1}`}
            className="h-1.5 rounded-full transition-all"
            style={{
              width: i === idx ? 24 : 6,
              background: i === idx ? "var(--accent)" : "var(--border-hover)",
            }}
          />
        ))}
      </div>
    </div>
  );
}
