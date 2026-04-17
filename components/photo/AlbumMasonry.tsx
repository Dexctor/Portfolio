"use client";

import { useState } from "react";
import Lightbox from "./Lightbox";
import type { AlbumPhoto } from "@/lib/data";

export default function AlbumMasonry({ photos }: { photos: AlbumPhoto[] }) {
  const [active, setActive] = useState<number | null>(null);

  return (
    <>
      <div
        className="columns-1 gap-2 md:columns-2 xl:columns-3"
        style={{ columnGap: 8 }}
      >
        {photos.map((p, i) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setActive(i)}
            className="mb-2 block w-full overflow-hidden transition-all hover:brightness-110"
            style={{
              aspectRatio: i % 3 === 0 ? "3/4" : i % 3 === 1 ? "4/5" : "1/1",
              background: `linear-gradient(${
                120 + i * 13
              }deg, #0A0A0A, #1a1a2e, #0A0A0A)`,
            }}
          >
            <div
              className="h-full w-full transition-transform duration-500 hover:scale-[1.02]"
              style={{ transformOrigin: "center" }}
            >
              <span className="sr-only">{p.alt}</span>
            </div>
          </button>
        ))}
      </div>

      <Lightbox
        photos={photos}
        index={active}
        onClose={() => setActive(null)}
        onIndexChange={setActive}
      />
    </>
  );
}
