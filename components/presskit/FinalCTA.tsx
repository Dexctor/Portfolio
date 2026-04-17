"use client";

import { ShimmerButton } from "@/components/ui/ShimmerButton";
import { GhostButton } from "@/components/ui/GhostButton";
import BlurFade from "@/components/ui/BlurFade";

export default function FinalCTA() {
  return (
    <section className="border-t border-[var(--border)] py-32">
      <div className="container-bertrand mx-auto flex max-w-2xl flex-col items-center gap-8 text-center">
        <BlurFade>
          <h2
            style={{
              fontSize: "clamp(32px, 4vw, 40px)",
              fontWeight: 700,
              letterSpacing: "-0.01em",
              color: "var(--text-primary)",
            }}
          >
            Convaincu<span style={{ color: "var(--accent)" }}> ?</span>
          </h2>
        </BlurFade>
        <BlurFade delay={0.1}>
          <p
            style={{
              fontSize: 16,
              fontWeight: 300,
              lineHeight: 1.7,
              color: "var(--text-secondary)",
            }}
          >
            Parlons de votre prochain projet.
          </p>
        </BlurFade>
        <BlurFade delay={0.2}>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <ShimmerButton as="a" href="#contact">
              Contactez-moi →
            </ShimmerButton>
            <GhostButton as="a" href="#">
              Télécharger le presskit ↓
            </GhostButton>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
