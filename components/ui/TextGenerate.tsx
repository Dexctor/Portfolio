"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";

type Props = {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
  perLetter?: number;
  accentLast?: boolean; // Si true, le dernier caractère (ex: ".") est en accent
};

export default function TextGenerate({
  text,
  className,
  style,
  delay = 0,
  perLetter = 0.05,
  accentLast = false,
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const letters = ref.current.querySelectorAll<HTMLElement>(".letter");
    gsap.set(letters, { opacity: 0, y: 10, filter: "blur(4px)" });
    gsap.to(letters, {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      duration: 0.4,
      ease: "power3.out",
      stagger: perLetter,
      delay,
    });
  }, [text, delay, perLetter]);

  return (
    <span ref={ref} className={cn("inline-block", className)} style={style}>
      {text.split("").map((ch, i) => {
        const isLast = accentLast && i === text.length - 1;
        return (
          <span
            key={i}
            className="letter inline-block whitespace-pre"
            style={isLast ? { color: "var(--accent)" } : undefined}
          >
            {ch}
          </span>
        );
      })}
    </span>
  );
}
