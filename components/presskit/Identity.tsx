"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lamp from "@/components/ui/Lamp";
import BlurFade from "@/components/ui/BlurFade";

export default function Identity() {
  const photoRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (photoRef.current) {
      gsap.fromTo(
        photoRef.current,
        { x: -40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: photoRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    }
    if (textRef.current) {
      gsap.fromTo(
        textRef.current,
        { x: 40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    }
  }, []);

  return (
    <section className="relative pb-32 pt-40">
      <Lamp />
      <div className="container-bertrand relative mt-16 text-center">
        <h1
          className="uppercase"
          style={{
            fontSize: "clamp(36px, 5vw, 48px)",
            fontWeight: 700,
            letterSpacing: "0.12em",
            color: "var(--text-primary)",
          }}
        >
          Bertrand Rose
        </h1>
        <p
          className="mt-4 uppercase"
          style={{
            fontSize: 16,
            fontWeight: 300,
            letterSpacing: "0.1em",
            color: "var(--text-secondary)",
          }}
        >
          Réalisateur &amp; Vidéaste événementiel
        </p>
      </div>

      <div className="container-bertrand mt-20 grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
        <div
          ref={photoRef}
          className="aspect-[4/5] w-full max-w-sm md:max-w-md"
          style={{
            background:
              "linear-gradient(135deg, #0A0A0A, #1a1a2e, #16213e, #0A0A0A)",
            border: "1px solid var(--border)",
          }}
        />
        <div ref={textRef} className="flex items-center">
          <BlurFade>
            <p
              style={{
                fontSize: 16,
                fontWeight: 300,
                lineHeight: 1.8,
                color: "var(--text-primary)",
              }}
            >
              Depuis cinq ans, je capte l'énergie des événements en France et ailleurs :
              festivals, clubs, mariages, captations live, clips. Mon approche est
              documentaire et cinématique — je cherche le moment qui raconte, pas juste
              le moment qui montre.
              <br />
              <br />
              Le montage est pour moi un second tournage. Chaque recap est coupé au
              millimètre pour garder le souffle du live jusqu'à la dernière seconde.
            </p>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
