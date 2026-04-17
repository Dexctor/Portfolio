"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

type Props = {
  title: string;
  subtitle?: string;
  counter?: string;
};

export default function PageHeader({ title, subtitle, counter }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const els = ref.current.querySelectorAll<HTMLElement>(".ph-reveal");
    gsap.fromTo(
      els,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.1,
      }
    );
  }, []);

  return (
    <div
      ref={ref}
      className="flex flex-col gap-6 border-b border-[var(--border)] pb-10 md:flex-row md:items-end md:justify-between"
    >
      <div className="space-y-3">
        <h1
          className="ph-reveal uppercase"
          style={{
            fontSize: "clamp(32px, 5vw, 56px)",
            fontWeight: 500,
            letterSpacing: "0.05em",
            color: "var(--text-primary)",
          }}
        >
          {title}
        </h1>
        {subtitle && (
          <p
            className="ph-reveal uppercase"
            style={{
              fontSize: 14,
              fontWeight: 300,
              letterSpacing: "0.1em",
              color: "var(--text-secondary)",
            }}
          >
            {subtitle}
          </p>
        )}
      </div>
      {counter && (
        <span
          className="ph-reveal uppercase tabular-nums"
          style={{
            fontSize: 14,
            fontWeight: 300,
            letterSpacing: "0.15em",
            color: "var(--text-tertiary)",
          }}
        >
          {counter}
        </span>
      )}
    </div>
  );
}
