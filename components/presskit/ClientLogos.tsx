"use client";

import Marquee from "@/components/ui/Marquee";
import { CLIENTS } from "@/lib/data";

function Chip({ name }: { name: string }) {
  return (
    <div
      className="flex h-10 w-[140px] shrink-0 items-center justify-center rounded-[4px] border px-3"
      style={{
        borderColor: "var(--border)",
        color: "var(--text-tertiary)",
        fontSize: 12,
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        fontWeight: 300,
      }}
    >
      {name}
    </div>
  );
}

export default function ClientLogos() {
  return (
    <section className="overflow-hidden py-24">
      <div className="container-bertrand mb-12 text-center">
        <h2
          className="uppercase"
          style={{
            fontSize: 13,
            letterSpacing: "0.2em",
            fontWeight: 300,
            color: "var(--text-secondary)",
          }}
        >
          Ils ont fait confiance
        </h2>
      </div>
      <Marquee speed={50}>
        {CLIENTS.map((c, i) => (
          <Chip key={`${c}-${i}`} name={c} />
        ))}
      </Marquee>
      <div className="mt-4">
        <Marquee speed={40} reverse>
          {CLIENTS.slice()
            .reverse()
            .map((c, i) => (
              <Chip key={`rev-${c}-${i}`} name={c} />
            ))}
        </Marquee>
      </div>
    </section>
  );
}
