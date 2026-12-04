"use client";

import { useState, type ReactNode } from "react";

/** Shows a poster (children) and swaps in the YouTube player only when clicked. */
export function Video({
  youtubeId,
  title,
  className,
  children,
}: {
  youtubeId: string;
  title: string;
  className?: string;
  children: ReactNode;
}) {
  const [playing, setPlaying] = useState(false);
  return (
    <div
      className={className}
      role={playing ? undefined : "button"}
      tabIndex={playing ? undefined : 0}
      aria-label={playing ? undefined : `Play video: ${title}`}
      onClick={() => setPlaying(true)}
      onKeyDown={(e) => {
        if (!playing && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          setPlaying(true);
        }
      }}
    >
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1`}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          title={title}
        />
      ) : (
        children
      )}
    </div>
  );
}
