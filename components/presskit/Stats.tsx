"use client";

import NumberTicker from "@/components/ui/NumberTicker";

const STATS = [
  { value: 150, label: "Événements" },
  { value: 30, label: "Artistes" },
  { value: 5, label: "Ans d'expérience" },
];

export default function Stats() {
  return (
    <section className="border-y border-[var(--border)] py-24">
      <div className="container-bertrand grid grid-cols-1 gap-12 text-center md:grid-cols-3">
        {STATS.map((s) => (
          <div key={s.label}>
            <div className="flex items-baseline justify-center">
              <span style={{ color: "var(--accent)", fontSize: "clamp(36px, 4.5vw, 56px)", fontWeight: 700 }}>
                +
              </span>
              <NumberTicker
                value={s.value}
                style={{
                  fontSize: "clamp(48px, 6vw, 72px)",
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  color: "var(--text-primary)",
                }}
              />
            </div>
            <div
              className="mt-4 uppercase"
              style={{
                fontSize: 13,
                letterSpacing: "0.15em",
                fontWeight: 300,
                color: "var(--text-secondary)",
              }}
            >
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
