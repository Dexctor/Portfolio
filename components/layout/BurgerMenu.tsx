"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

type MenuItem = {
  number: string;
  label: string;
  target?: string;
  children?: { label: string; target: string }[];
};

const ITEMS: MenuItem[] = [
  {
    number: "01",
    label: "Réalisations",
    children: [
      { label: "Recap", target: "recap" },
      { label: "Full Set", target: "full-set" },
      { label: "Clip", target: "clip" },
    ],
  },
  { number: "02", label: "Photos", target: "photos" },
  { number: "03", label: "Presskit", target: "presskit" },
  { number: "04", label: "Contact", target: "contact" },
];

export default function BurgerMenu() {
  const [open, setOpen] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);

  // Dot pulse
  useEffect(() => {
    if (!dotRef.current) return;
    const tl = gsap.to(dotRef.current, {
      scale: 1.25,
      duration: 0.9,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    });
    return () => {
      tl.kill();
    };
  }, []);

  // Open / close animation
  useEffect(() => {
    const overlay = overlayRef.current;
    const content = contentRef.current;
    if (!overlay || !content) return;

    if (open) {
      document.body.style.overflow = "hidden";
      gsap.set(overlay, { display: "block" });
      gsap.fromTo(
        overlay,
        { clipPath: "circle(0% at calc(100% - 56px) 56px)" },
        {
          clipPath: "circle(150% at calc(100% - 56px) 56px)",
          duration: 0.6,
          ease: "power4.inOut",
        }
      );
      const items = content.querySelectorAll<HTMLElement>(".menu-item");
      gsap.fromTo(
        items,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.06,
          delay: 0.3,
        }
      );
      const socials = content.querySelectorAll<HTMLElement>(".menu-social");
      gsap.fromTo(
        socials,
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.05,
          delay: 0.3 + items.length * 0.06 + 0.1,
        }
      );
    } else {
      document.body.style.overflow = "";
      const items = content.querySelectorAll<HTMLElement>(".menu-item");
      gsap.to(items, {
        y: -20,
        opacity: 0,
        duration: 0.25,
        ease: "power2.in",
        stagger: 0.03,
      });
      gsap.to(overlay, {
        clipPath: "circle(0% at calc(100% - 56px) 56px)",
        duration: 0.45,
        delay: 0.1,
        ease: "power4.inOut",
        onComplete: () => {
          if (overlay) overlay.style.display = "none";
        },
      });
    }
  }, [open]);

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const scrollTo = (target: string) => {
    setOpen(false);
    // Laisse l'overlay se fermer avant de scroller
    setTimeout(() => {
      if (target === "accueil") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const el = document.getElementById(target);
      if (!el) return;
      const y = el.getBoundingClientRect().top + window.scrollY - 24;
      window.scrollTo({ top: y, behavior: "smooth" });
    }, 500);
  };

  return (
    <>
      {/* Bouton MENU / FERMER */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        aria-expanded={open}
        className="fixed right-8 top-8 z-[101] flex items-center gap-2 text-[12px] uppercase text-[var(--text-primary)] transition-all duration-300 hover:-translate-x-1"
        style={{ letterSpacing: "0.15em", fontWeight: 300 }}
      >
        <span
          ref={dotRef}
          className="inline-block h-2 w-2 rounded-full"
          style={{ background: "var(--accent)" }}
        />
        <span>{open ? "Fermer" : "Menu"}</span>
      </button>

      {/* Overlay */}
      <div
        ref={overlayRef}
        className="fixed inset-0 z-[100] hidden"
        style={{
          background: "rgba(0,0,0,0.98)",
          clipPath: "circle(0% at calc(100% - 56px) 56px)",
        }}
        aria-hidden={!open}
      >
        <div
          ref={contentRef}
          className="flex h-full flex-col justify-center px-8 md:px-20"
        >
          <nav className="space-y-6 md:space-y-8">
            {ITEMS.map((it) => (
              <div key={it.number} className="menu-item">
                <div className="flex items-baseline gap-6">
                  <span
                    className="text-[14px] tabular-nums"
                    style={{
                      color: "var(--text-tertiary)",
                      fontWeight: 300,
                    }}
                  >
                    {it.number}
                  </span>
                  {it.target ? (
                    <MenuLink
                      label={it.label}
                      onClick={() => scrollTo(it.target!)}
                    />
                  ) : (
                    <span
                      className="uppercase"
                      style={{
                        fontSize: "clamp(32px, 5vw, 64px)",
                        fontWeight: 500,
                        letterSpacing: "0.05em",
                        color: "var(--text-primary)",
                      }}
                    >
                      {it.label}
                    </span>
                  )}
                </div>
                {it.children && (
                  <div className="mt-3 space-y-2 pl-10">
                    {it.children.map((c) => (
                      <MenuLink
                        key={c.target}
                        label={c.label}
                        small
                        onClick={() => scrollTo(c.target)}
                      />
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="mt-16 flex gap-6">
            <a
              href="https://instagram.com/brfilmmaker"
              target="_blank"
              rel="noreferrer noopener"
              className="menu-social text-[12px] uppercase transition-colors"
              style={{
                letterSpacing: "0.15em",
                fontWeight: 300,
                color: "var(--text-tertiary)",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--accent)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "var(--text-tertiary)")
              }
            >
              Instagram
            </a>
            <span
              className="menu-social text-[12px]"
              style={{ color: "var(--text-tertiary)" }}
            >
              ·
            </span>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer noopener"
              className="menu-social text-[12px] uppercase transition-colors"
              style={{
                letterSpacing: "0.15em",
                fontWeight: 300,
                color: "var(--text-tertiary)",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--accent)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "var(--text-tertiary)")
              }
            >
              Youtube
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

function MenuLink({
  label,
  small,
  onClick,
}: {
  label: string;
  small?: boolean;
  onClick: () => void;
}) {
  const lineRef = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  const onEnter = () => {
    if (lineRef.current) {
      gsap.to(lineRef.current, { width: 40, duration: 0.3, ease: "power3.out" });
    }
    if (textRef.current) {
      gsap.to(textRef.current, {
        x: 8,
        color: "var(--text-primary)",
        duration: 0.3,
        ease: "power3.out",
      });
    }
  };

  const onLeave = () => {
    if (lineRef.current) {
      gsap.to(lineRef.current, { width: 0, duration: 0.3, ease: "power3.out" });
    }
    if (textRef.current) {
      gsap.to(textRef.current, {
        x: 0,
        color: "var(--text-secondary)",
        duration: 0.3,
        ease: "power3.out",
      });
    }
  };

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className="group inline-flex items-center gap-3 text-left"
    >
      <span
        ref={lineRef}
        aria-hidden
        className="inline-block h-px"
        style={{ width: 0, background: "var(--text-primary)" }}
      />
      <span
        ref={textRef}
        className="uppercase"
        style={{
          fontSize: small
            ? "clamp(16px, 2vw, 22px)"
            : "clamp(32px, 5vw, 64px)",
          fontWeight: small ? 300 : 500,
          letterSpacing: small ? "0.1em" : "0.05em",
          color: "var(--text-secondary)",
        }}
      >
        {label}
      </span>
    </button>
  );
}
