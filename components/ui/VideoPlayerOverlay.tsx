"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { X } from "lucide-react";

type Props = {
  open: boolean;
  onClose: () => void;
  src?: string;
  title?: string;
  poster?: string;
};

export default function VideoPlayerOverlay({
  open,
  onClose,
  src,
  title,
  poster,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open) {
      document.body.style.overflow = "hidden";
      gsap.fromTo(
        el,
        { opacity: 0, scale: 0.95, display: "flex" },
        { opacity: 1, scale: 1, duration: 0.4, ease: "power3.out" }
      );
    } else {
      document.body.style.overflow = "";
      gsap.to(el, {
        opacity: 0,
        scale: 0.98,
        duration: 0.3,
        ease: "power2.in",
        onComplete: () => {
          if (el) el.style.display = "none";
        },
      });
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <div
      ref={ref}
      className="fixed inset-0 z-[200] hidden items-center justify-center bg-black"
      style={{ opacity: 0 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button
        onClick={onClose}
        aria-label="Fermer"
        className="absolute right-8 top-8 text-[var(--text-primary)] hover:text-[var(--accent)]"
      >
        <X size={28} strokeWidth={1} />
      </button>

      {title && (
        <span
          className="absolute left-8 top-8 text-[12px] uppercase"
          style={{
            letterSpacing: "0.15em",
            color: "var(--text-secondary)",
            fontWeight: 300,
          }}
        >
          {title}
        </span>
      )}

      <div className="relative aspect-video w-[min(1280px,90vw)] bg-black">
        {src ? (
          <video
            key={open ? src : ""}
            src={src}
            poster={poster}
            controls
            autoPlay
            className="h-full w-full"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center border border-[var(--border)]">
            <span
              className="text-[12px] uppercase"
              style={{
                letterSpacing: "0.2em",
                color: "var(--text-tertiary)",
                fontWeight: 300,
              }}
            >
              Vidéo indisponible (placeholder)
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
