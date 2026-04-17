"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function SpotlightCursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    // Masqué si pas de souris (mobile / tactile)
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const el = ref.current;
    if (!el) return;

    gsap.set(el, { opacity: 0, xPercent: -50, yPercent: -50 });

    const quickX = gsap.quickTo(el, "x", { duration: 0.3, ease: "power2.out" });
    const quickY = gsap.quickTo(el, "y", { duration: 0.3, ease: "power2.out" });

    const onMove = (e: MouseEvent) => {
      quickX(e.clientX);
      quickY(e.clientY);
      gsap.to(el, { opacity: 1, duration: 0.2, overwrite: "auto" });
    };

    const onLeave = () => {
      gsap.to(el, { opacity: 0, duration: 0.3, overwrite: "auto" });
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-50 hidden md:block"
      style={{
        width: 600,
        height: 600,
        background:
          "radial-gradient(circle, rgba(200,169,126,0.10) 0%, rgba(200,169,126,0.04) 30%, transparent 65%)",
        mixBlendMode: "screen",
      }}
    />
  );
}
