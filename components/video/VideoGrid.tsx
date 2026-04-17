"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import VideoCard from "./VideoCard";
import VideoPlayerOverlay from "@/components/ui/VideoPlayerOverlay";
import type { Video } from "@/lib/data";

type Props = { videos: Video[]; showSocial?: boolean };

export default function VideoGrid({ videos, showSocial = false }: Props) {
  const gridRef = useRef<HTMLDivElement>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [playing, setPlaying] = useState<Video | null>(null);

  useEffect(() => {
    if (!gridRef.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const cards = gridRef.current.querySelectorAll<HTMLElement>(".video-card");
    cards.forEach((card, i) => {
      gsap.fromTo(
        card,
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          delay: (i % 2) * 0.12,
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    });
    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [videos.length]);

  return (
    <>
      <div
        ref={gridRef}
        className="grid grid-cols-1 gap-6 md:grid-cols-2"
      >
        {videos.map((v) => (
          <VideoCard
            key={v.id}
            video={v}
            hovered={hoveredId === v.id}
            dimmed={hoveredId !== null && hoveredId !== v.id}
            onHover={(h) => setHoveredId(h ? v.id : null)}
            onClick={() => setPlaying(v)}
            showSocial={showSocial}
          />
        ))}
      </div>

      <VideoPlayerOverlay
        open={playing !== null}
        onClose={() => setPlaying(null)}
        src={playing?.src}
        poster={playing?.poster}
        title={playing?.title}
      />
    </>
  );
}
