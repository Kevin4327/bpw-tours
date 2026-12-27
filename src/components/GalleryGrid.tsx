"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, MapPin, X } from "lucide-react";
import type { GalleryItem } from "@/data/tours";
import { withBasePath } from "@/lib/assets";

type GalleryFilter = "all" | GalleryItem["category"];

const FILTERS: Array<{ id: GalleryFilter; label: string }> = [
  { id: "all", label: "All photos" },
  { id: "culture", label: "Culture & Heritage" },
  { id: "highlands", label: "Hill Country" },
  { id: "coast-wildlife", label: "Coast & Wildlife" },
];

export function GalleryGrid({ items: allItems }: { items: GalleryItem[] }) {
  const [filter, setFilter] = useState<GalleryFilter>("all");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const items =
    filter === "all"
      ? allItems
      : allItems.filter((item) => item.category === filter);

  const activeItem = selectedIndex !== null ? items[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, items.length]);

  return (
    <div>
      <div className="tab-list" role="tablist" aria-label="Gallery categories">
        {FILTERS.map((cat) => (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={filter === cat.id}
            className="tab-btn"
            onClick={() => {
              setFilter(cat.id);
              setSelectedIndex(null);
            }}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="gallery-grid">
        {items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            className={`gallery-tile${item.aspect === "landscape" ? " gallery-tile--wide" : ""}`}
            onClick={() => setSelectedIndex(idx)}
            aria-label={`View ${item.title} in full screen`}
          >
            <img src={withBasePath(item.image)} alt={`${item.title}, ${item.location}`} loading="lazy" />
            <span className="gallery-tile-scrim" aria-hidden="true" />
            <span className="gallery-tile-caption">
              <span className="gallery-tile-location">
                <MapPin size={13} aria-hidden="true" />
                <span>{item.location}</span>
              </span>
              <strong>{item.title}</strong>
            </span>
          </button>
        ))}
      </div>

      {activeItem && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setSelectedIndex(null)}
        >
          <div className="lightbox-panel" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              aria-label="Close image preview"
              onClick={() => setSelectedIndex(null)}
            >
              <X size={20} aria-hidden="true" />
            </button>

            <div className="lightbox-media">
              <img src={withBasePath(activeItem.image)} alt={activeItem.title} />
              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    className="lightbox-nav lightbox-nav--prev"
                    aria-label="Previous photo"
                    onClick={() =>
                      setSelectedIndex((prev) =>
                        prev === null ? 0 : (prev - 1 + items.length) % items.length
                      )
                    }
                  >
                    <ChevronLeft size={22} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="lightbox-nav lightbox-nav--next"
                    aria-label="Next photo"
                    onClick={() =>
                      setSelectedIndex((prev) =>
                        prev === null ? 0 : (prev + 1) % items.length
                      )
                    }
                  >
                    <ChevronRight size={22} aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="lightbox-footer">
              <div>
                <span className="lightbox-location">{activeItem.location}</span>
                <h3>{activeItem.title}</h3>
              </div>
              <Link
                href={`/book?route=${encodeURIComponent(activeItem.routeMatch)}`}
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
