"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

type Props = {
  active: boolean;
  duration?: number;
  color?: string;
};

// Border-beam avec animation GSAP via offset-distance (CSS Motion Path)
export default function BorderBeam({
  active,
  duration = 3,
  color = "var(--accent)",
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const wrapRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const beam = ref.current;
    const wrap = wrapRef.current;
    if (!beam || !wrap) return;

    if (active) {
      gsap.to(wrap, { opacity: 1, duration: 0.3 });
      const tl = gsap.to(beam, {
        keyframes: [{ "offsetDistance": "0%" }, { "offsetDistance": "100%" }],
        duration,
        repeat: -1,
        ease: "none",
      });
      return () => {
        tl.kill();
      };
    } else {
      gsap.to(wrap, { opacity: 0, duration: 0.3 });
    }
  }, [active, duration]);

  return (
    <span
      ref={wrapRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 rounded-[4px]"
      style={{
        opacity: 0,
        padding: 1,
      }}
    >
      <span
        className="absolute inset-0 rounded-[4px]"
        style={{
          background: "transparent",
          boxShadow: `inset 0 0 0 1px ${color}55`,
        }}
      />
      <span
        ref={ref}
        style={{
          position: "absolute",
          width: 80,
          height: 2,
          background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
          filter: "blur(1px)",
          offsetPath: "rect(0 100% 100% 0 round 4px)",
          offsetDistance: "0%",
          offsetRotate: "auto",
        }}
      />
    </span>
  );
}
