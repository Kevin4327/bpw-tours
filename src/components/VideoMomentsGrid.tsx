"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MapPin, Play, X } from "lucide-react";
import type { VideoMoment } from "@/lib/store";
import { withBasePath } from "@/lib/assets";

export function VideoMomentsGrid({ videos }: { videos: VideoMoment[] }) {
  const [active, setActive] = useState<VideoMoment | null>(null);

  useEffect(() => {
    if (!active) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setActive(null);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active]);

  if (videos.length === 0) return null;

  return (
    <div>
      <div className="video-grid">
        {videos.map((vid) => (
          <button
            key={vid.id}
            type="button"
            className="video-card"
            onClick={() => setActive(vid)}
            aria-label={`Play video: ${vid.title}`}
          >
            <img src={withBasePath(vid.posterUrl)} alt={vid.title} loading="lazy" />
            <span className="gallery-tile-scrim" aria-hidden="true" />
            {vid.duration && <span className="video-duration">{vid.duration}</span>}
            <span className="video-play-badge" aria-hidden="true">
              <Play size={22} fill="currentColor" />
            </span>
            <span className="gallery-tile-caption">
              <span className="gallery-tile-location">
                <MapPin size={13} aria-hidden="true" />
                <span>{vid.location}</span>
              </span>
              <strong>{vid.title}</strong>
            </span>
          </button>
        ))}
      </div>

      {active && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onClick={() => setActive(null)}
        >
          <div className="lightbox-panel" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              aria-label="Close video player"
              onClick={() => setActive(null)}
            >
              <X size={20} aria-hidden="true" />
            </button>

            <div className="lightbox-media">
              <video
                key={active.id}
                src={withBasePath(active.videoUrl)}
                poster={withBasePath(active.posterUrl)}
                controls
                autoPlay
                playsInline
                preload="metadata"
                className="lightbox-video"
              />
            </div>

            <div className="lightbox-footer">
              <div>
                <span className="lightbox-location">{active.location}</span>
                <h3>{active.title}</h3>
              </div>
              <Link
                href={`/book?route=${encodeURIComponent(active.routeMatch)}`}
                className="btn btn--primary btn--compact"
              >
                Plan a trip here
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
