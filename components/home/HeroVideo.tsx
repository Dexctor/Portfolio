"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import TextGenerate from "@/components/ui/TextGenerate";
import Spotlight from "@/components/ui/Spotlight";
import { ShimmerButton } from "@/components/ui/ShimmerButton";
import { GhostButton } from "@/components/ui/GhostButton";
import VideoPlayerOverlay from "@/components/ui/VideoPlayerOverlay";

export default function HeroVideo() {
  const subtitleRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showreelOpen, setShowreelOpen] = useState(false);

  useEffect(() => {
    if (subtitleRef.current) {
      gsap.fromTo(
        subtitleRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", delay: 1.1 }
      );
    }
    if (ctaRef.current) {
      gsap.fromTo(
        ctaRef.current.children,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.1,
          delay: 1.4,
        }
      );
    }

    // Scroll indicator — width pulse + hide on scroll
    if (scrollRef.current) {
      const line = scrollRef.current.querySelector<HTMLElement>(".scroll-line");
      if (line) {
        gsap.to(line, {
          width: 80,
          duration: 1.4,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
      }
      gsap.fromTo(
        scrollRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.8, delay: 1.8 }
      );

      const onScroll = () => {
        if (!scrollRef.current) return;
        gsap.to(scrollRef.current, {
          opacity: window.scrollY > 100 ? 0 : 1,
          duration: 0.3,
        });
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }
  }, []);

  return (
    <>
      <section className="relative flex min-h-screen w-full items-center overflow-hidden">
        {/* Vidéo de fond */}
        <video
          className="absolute inset-0 h-full w-full object-cover"
          style={{ opacity: 0.15, filter: "grayscale(1)" }}
          autoPlay
          loop
          muted
          playsInline
          poster="/hero-poster.jpg"
        >
          {/* Fallback : pas de src → reste un div noir, pas de lien cassé */}
        </video>

        {/* Dégradé pour assurer lisibilité */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.9) 100%)",
          }}
        />

        {/* Spotlight derrière le nom */}
        <Spotlight className="left-0 top-1/2 -translate-y-1/2" size={900} />

        <div className="container-bertrand relative z-10 w-full pt-40">
          <h1
            className="uppercase leading-none"
            style={{
              fontSize: "clamp(48px, 10vw, 120px)",
              fontWeight: 700,
              letterSpacing: "0.15em",
              color: "var(--text-primary)",
            }}
          >
            <span className="block">
              <TextGenerate text="BERTRAND" perLetter={0.05} />
            </span>
            <span className="mt-2 block">
              <TextGenerate
                text="ROSE."
                perLetter={0.05}
                delay={0.5}
                accentLast
              />
            </span>
          </h1>

          <div
            ref={subtitleRef}
            className="mt-8 max-w-xl uppercase"
            style={{
              fontSize: "16px",
              fontWeight: 300,
              letterSpacing: "0.1em",
              color: "var(--text-secondary)",
            }}
          >
            Réalisateur &amp; Vidéaste événementiel
            <br />
            Basé en France · Disponible partout
          </div>

          <div ref={ctaRef} className="mt-12 flex flex-wrap gap-4">
            <ShimmerButton onClick={() => setShowreelOpen(true)}>
              Voir le showreel ▶
            </ShimmerButton>
            <GhostButton as="a" href="#contact">
              Me contacter
            </GhostButton>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          ref={scrollRef}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-center"
        >
          <span
            className="block uppercase"
            style={{
              fontSize: 10,
              letterSpacing: "0.2em",
              color: "var(--text-tertiary)",
              fontWeight: 300,
            }}
          >
            Scroll
          </span>
          <span
            className="scroll-line mx-auto mt-2 block h-px"
            style={{ width: 60, background: "var(--text-tertiary)" }}
          />
        </div>
      </section>

      <VideoPlayerOverlay
        open={showreelOpen}
        onClose={() => setShowreelOpen(false)}
        title="Showreel — Bertrand Rose"
      />
    </>
  );
}
