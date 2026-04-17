"use client";

import { ReactNode, useRef, useState } from "react";

type Props = {
  children: ReactNode;
  reverse?: boolean;
  speed?: number; // seconds
  className?: string;
};

export default function Marquee({
  children,
  reverse = false,
  speed = 40,
  className = "",
}: Props) {
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div
      className={`overflow-hidden ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        ref={ref}
        className="flex w-max items-center gap-8"
        style={{
          animation: `${reverse ? "marquee-x-reverse" : "marquee-x"} ${speed}s linear infinite`,
          animationPlayState: paused ? "paused" : "running",
        }}
      >
        {children}
        {children}
      </div>
    </div>
  );
}
