"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  size?: number;
};

export default function Spotlight({ className, size = 700 }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const tl = gsap.to(ref.current, {
      opacity: 0.55,
      scale: 1.08,
      duration: 3,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    });
    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className={cn("pointer-events-none absolute", className)}
      style={{
        width: size,
        height: size,
        background:
          "radial-gradient(ellipse at center, rgba(200,169,126,0.14), rgba(200,169,126,0.05) 40%, transparent 70%)",
        filter: "blur(30px)",
        opacity: 0.3,
      }}
    />
  );
}
