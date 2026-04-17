"use client";

import {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  forwardRef,
  useRef,
} from "react";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";

type CommonProps = {
  className?: string;
  children: React.ReactNode;
  magnetic?: boolean;
  as?: "button" | "a";
};

type Props = CommonProps &
  (ButtonHTMLAttributes<HTMLButtonElement> | AnchorHTMLAttributes<HTMLAnchorElement>);

export const GhostButton = forwardRef<HTMLElement, Props>(function GhostButton(
  props,
  ref
) {
  const {
    className,
    children,
    as = "button",
    magnetic = true,
    ...rest
  } = props;
  const localRef = useRef<HTMLElement | null>(null);

  const onMove = (e: React.MouseEvent) => {
    if (!magnetic) return;
    const el = localRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    gsap.to(el, {
      x: x * 0.2,
      y: y * 0.2,
      duration: 0.4,
      ease: "power3.out",
    });
  };

  const onLeave = () => {
    const el = localRef.current;
    if (!el) return;
    gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1,0.5)" });
  };

  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-[4px] border border-[var(--border)] bg-transparent px-8 py-4 text-[12px] uppercase text-[var(--text-primary)] transition-[border-color,color] duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]",
    className
  );
  const style = { letterSpacing: "0.12em", fontWeight: 500 } as const;

  const setRef = (el: HTMLElement | null) => {
    localRef.current = el;
    if (typeof ref === "function") ref(el);
    else if (ref) (ref as React.MutableRefObject<HTMLElement | null>).current = el;
  };

  if (as === "a") {
    return (
      <a
        ref={setRef as React.Ref<HTMLAnchorElement>}
        className={classes}
        style={style}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={setRef as React.Ref<HTMLButtonElement>}
      className={classes}
      style={style}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
});
