"use client";

import { useState } from "react";
import Link from "next/link";
import type { DestinationItem } from "@/data/tours";
import { withBasePath } from "@/lib/assets";

type DestFilter = "all" | "heritage" | "wildlife" | "crafts-wellness" | "hills-coast";

const FILTERS: Array<{ id: DestFilter; label: string }> = [
  { id: "all", label: "All experiences" },
  { id: "wildlife", label: "Elephants, Safari & Whales" },
  { id: "crafts-wellness", label: "Gems, Spices, Batik & Spa" },
  { id: "hills-coast", label: "Tea, Hills & Seafood" },
  { id: "heritage", label: "Sigiriya & Heritage" },
];

export function DestinationCards({
  items,
  showFilters = true,
}: {
  items: DestinationItem[];
  showFilters?: boolean;
}) {
  const [active, setActive] = useState<DestFilter>("all");

  const visible =
    active === "all"
      ? items
      : items.filter((d) => (d.category || "heritage") === active);

  return (
    <div>
      {showFilters && (
        <div className="tab-list" role="tablist" aria-label="Experience categories">
          {FILTERS.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active === cat.id}
              className="tab-btn"
              onClick={() => setActive(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>
      )}

      <div className="dest-grid">
        {visible.map((dest) => (
          <Link
            key={dest.id}
            href={`/destinations#${dest.id}`}
            className="dest-card"
            aria-label={`Explore ${dest.name} in ${dest.region}`}
          >
            <img src={withBasePath(dest.image)} alt={`${dest.name}, ${dest.region}`} loading="lazy" />
            <span className="dest-card-scrim" aria-hidden="true" />
            <span className="dest-card-body">
              <span className="dest-card-region">{dest.region}</span>
              <h3>{dest.name}</h3>
              <p>{dest.summary}</p>
              <span className="dest-card-season">Best: {dest.bestMonths}</span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
