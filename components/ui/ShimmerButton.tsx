"use client";

import { AnchorHTMLAttributes, ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

type CommonProps = {
  className?: string;
  children: React.ReactNode;
  as?: "button" | "a";
};

type Props = CommonProps &
  (ButtonHTMLAttributes<HTMLButtonElement> | AnchorHTMLAttributes<HTMLAnchorElement>);

export const ShimmerButton = forwardRef<HTMLElement, Props>(function ShimmerButton(
  props,
  ref
) {
  const { className, children, as = "button", ...rest } = props;

  const classes = cn(
    "relative isolate inline-flex items-center justify-center gap-2 overflow-hidden rounded-[4px] border border-[var(--accent)]/50 bg-black px-8 py-4 text-[12px] uppercase text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]",
    className
  );

  const inner = (
    <>
      {/* Shimmer */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(110deg, transparent 30%, rgba(200,169,126,0.5) 50%, transparent 70%)",
          animation: "shimmer-slide 3s linear infinite",
        }}
      />
      {/* Glow inner */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(200,169,126,0.15), transparent 70%)",
        }}
      />
      <span
        className="relative"
        style={{ letterSpacing: "0.12em", fontWeight: 500 }}
      >
        {children}
      </span>
    </>
  );

  if (as === "a") {
    return (
      <a
        ref={ref as React.Ref<HTMLAnchorElement>}
        className={classes}
        {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      className={classes}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {inner}
    </button>
  );
});
