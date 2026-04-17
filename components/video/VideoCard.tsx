"use client";

import { useRef } from "react";
import BorderBeam from "@/components/ui/BorderBeam";
import type { Video } from "@/lib/data";
import { Play } from "lucide-react";

type Props = {
  video: Video;
  hovered: boolean;
  dimmed: boolean;
  onHover: (h: boolean) => void;
  onClick: () => void;
  showSocial?: boolean;
};

export default function VideoCard({
  video,
  hovered,
  dimmed,
  onHover,
  onClick,
  showSocial = false,
}: Props) {
  const imgRef = useRef<HTMLDivElement>(null);

  return (
    <div
      className="video-card group relative cursor-pointer"
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      onClick={onClick}
      style={{
        opacity: dimmed ? 0.3 : 1,
        filter: dimmed ? "blur(2px)" : "none",
        transition: "opacity 0.4s ease, filter 0.4s ease",
      }}
    >
      {/* Thumbnail */}
      <div
        className="relative aspect-video overflow-hidden rounded-[4px] border bg-[var(--bg-elevated)]"
        style={{
          borderColor: hovered ? "transparent" : "var(--border)",
          transition: "border-color 0.3s",
        }}
      >
        <div
          ref={imgRef}
          className="absolute inset-0 flex items-center justify-center"
          style={{
            background:
              "linear-gradient(135deg, #0A0A0A 0%, #111111 50%, #0A0A0A 100%)",
            transform: hovered ? "scale(1.03)" : "scale(1)",
            transition: "transform 0.6s ease",
          }}
        >
          {/* Placeholder visuel minimaliste */}
          <span
            className="uppercase"
            style={{
              fontSize: 10,
              letterSpacing: "0.3em",
              color: "var(--text-tertiary)",
              fontWeight: 300,
            }}
          >
            {video.category === "clip" ? "Clip" : "Recap"}
          </span>

          {/* Play icon apparait au hover */}
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300"
            style={{ opacity: hovered ? 1 : 0 }}
          >
            <div
              className="flex h-16 w-16 items-center justify-center rounded-full border"
              style={{
                borderColor: "var(--accent)",
                background: "rgba(0,0,0,0.4)",
                backdropFilter: "blur(8px)",
              }}
            >
              <Play
                size={22}
                strokeWidth={1.2}
                fill="var(--accent)"
                color="var(--accent)"
              />
            </div>
          </div>
        </div>

        <BorderBeam active={hovered} />
      </div>

      {/* Légende */}
      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3
            className="truncate"
            style={{
              fontSize: 16,
              fontWeight: 500,
              color: "var(--text-primary)",
            }}
          >
            {video.title}
          </h3>
          <p
            className="mt-1 truncate"
            style={{
              fontSize: 13,
              fontWeight: 300,
              color: "var(--text-secondary)",
            }}
          >
            {hovered ? (
              <span style={{ color: "var(--accent)" }}>▶ Regarder</span>
            ) : (
              video.client
            )}
          </p>
        </div>

        {showSocial && (
          <div className="flex shrink-0 items-center gap-3">
            {video.instagram && (
              <a
                href={video.instagram}
                target="_blank"
                rel="noreferrer noopener"
                onClick={(e) => e.stopPropagation()}
                className="uppercase transition-colors"
                style={{
                  fontSize: 11,
                  letterSpacing: "0.15em",
                  color: "var(--text-tertiary)",
                  fontWeight: 300,
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--text-primary)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--text-tertiary)")
                }
              >
                IG ↗
              </a>
            )}
            {video.youtube && (
              <a
                href={video.youtube}
                target="_blank"
                rel="noreferrer noopener"
                onClick={(e) => e.stopPropagation()}
                className="uppercase transition-colors"
                style={{
                  fontSize: 11,
                  letterSpacing: "0.15em",
                  color: "var(--text-tertiary)",
                  fontWeight: 300,
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--text-primary)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--text-tertiary)")
                }
              >
                YT ↗
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
