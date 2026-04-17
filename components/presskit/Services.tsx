"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { SERVICES } from "@/lib/data";

function ServiceCard({
  service,
}: {
  service: { number: string; title: string; description: string };
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);

  const onEnter = () => {
    if (cardRef.current)
      gsap.to(cardRef.current, {
        y: -4,
        borderColor: "var(--border-hover)",
        duration: 0.3,
        ease: "power3.out",
      });
    if (numRef.current)
      gsap.to(numRef.current, { scale: 1.2, duration: 0.3, ease: "power3.out" });
  };
  const onLeave = () => {
    if (cardRef.current)
      gsap.to(cardRef.current, {
        y: 0,
        borderColor: "var(--border)",
        duration: 0.3,
        ease: "power3.out",
      });
    if (numRef.current)
      gsap.to(numRef.current, { scale: 1, duration: 0.3, ease: "power3.out" });
  };

  return (
    <div
      ref={cardRef}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className="flex flex-col gap-6 border p-8 md:p-10"
      style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}
    >
      <span
        ref={numRef}
        className="inline-block origin-left tabular-nums"
        style={{
          fontSize: 14,
          color: "var(--accent)",
          fontWeight: 500,
          letterSpacing: "0.1em",
        }}
      >
        {service.number}
      </span>
      <h3
        style={{
          fontSize: 20,
          fontWeight: 500,
          color: "var(--text-primary)",
          letterSpacing: "0.02em",
        }}
      >
        {service.title}
      </h3>
      <p
        style={{
          fontSize: 14,
          fontWeight: 300,
          color: "var(--text-secondary)",
          lineHeight: 1.7,
        }}
      >
        {service.description}
      </p>
    </div>
  );
}

export default function Services() {
  return (
    <section className="py-24">
      <div className="container-bertrand">
        <h2
          className="mb-16 text-center uppercase"
          style={{
            fontSize: 13,
            letterSpacing: "0.2em",
            fontWeight: 300,
            color: "var(--text-secondary)",
          }}
        >
          Services
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SERVICES.map((s) => (
            <ServiceCard key={s.number} service={s} />
          ))}
        </div>
      </div>
    </section>
  );
}
