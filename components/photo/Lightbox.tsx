"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { AlbumPhoto } from "@/lib/data";

type Props = {
  photos: AlbumPhoto[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (i: number) => void;
};

export default function Lightbox({ photos, index, onClose, onIndexChange }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const open = index !== null;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open) {
      document.body.style.overflow = "hidden";
      gsap.fromTo(
        el,
        { opacity: 0, display: "flex" },
        { opacity: 1, duration: 0.3 }
      );
    } else {
      document.body.style.overflow = "";
      gsap.to(el, {
        opacity: 0,
        duration: 0.3,
        onComplete: () => {
          if (el) el.style.display = "none";
        },
      });
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    if (!imgRef.current) return;
    gsap.fromTo(imgRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3 });
  }, [index, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && index !== null) {
        onIndexChange((index - 1 + photos.length) % photos.length);
      }
      if (e.key === "ArrowRight" && index !== null) {
        onIndexChange((index + 1) % photos.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, index, photos.length, onClose, onIndexChange]);

  // Swipe mobile
  const touchStart = useRef<number | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    touchStart.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStart.current === null || index === null) return;
    const delta = e.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(delta) > 50) {
      if (delta > 0) onIndexChange((index - 1 + photos.length) % photos.length);
      else onIndexChange((index + 1) % photos.length);
    }
    touchStart.current = null;
  };

  return (
    <div
      ref={ref}
      className="fixed inset-0 z-[200] hidden items-center justify-center bg-black"
      style={{ opacity: 0 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <button
        onClick={onClose}
        aria-label="Fermer"
        className="absolute right-8 top-8 text-[var(--text-primary)] hover:text-[var(--accent)]"
      >
        <X size={28} strokeWidth={1} />
      </button>

      <button
        onClick={() =>
          index !== null &&
          onIndexChange((index - 1 + photos.length) % photos.length)
        }
        aria-label="Précédente"
        className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] hover:text-[var(--accent)] md:left-8"
      >
        <ChevronLeft size={40} strokeWidth={1} />
      </button>
      <button
        onClick={() =>
          index !== null && onIndexChange((index + 1) % photos.length)
        }
        aria-label="Suivante"
        className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] hover:text-[var(--accent)] md:right-8"
      >
        <ChevronRight size={40} strokeWidth={1} />
      </button>

      {index !== null && (
        <div
          ref={imgRef}
          className="relative flex items-center justify-center"
          style={{ width: "min(90vw, 1400px)", height: "90vh" }}
        >
          <div
            className="h-full w-full"
            style={{
              background: `linear-gradient(${
                135 + index * 23
              }deg, #0A0A0A, #1a1a2e, #16213e, #0A0A0A)`,
            }}
          />
          <span
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 uppercase"
            style={{
              fontSize: 12,
              letterSpacing: "0.3em",
              color: "var(--text-tertiary)",
              fontWeight: 300,
            }}
          >
            Photo {photos[index].id}
          </span>
        </div>
      )}

      {index !== null && (
        <span
          className="absolute bottom-6 left-1/2 -translate-x-1/2 uppercase tabular-nums"
          style={{
            fontSize: 12,
            letterSpacing: "0.2em",
            color: "var(--text-secondary)",
            fontWeight: 300,
          }}
        >
          {index + 1} / {photos.length}
        </span>
      )}
    </div>
  );
}
