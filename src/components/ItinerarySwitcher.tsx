"use client";

import { useState } from "react";
import Link from "next/link";
import { ROUTES, type RouteItem } from "@/data/tours";

type TabId = "all" | RouteItem["category"];

const CATEGORIES: Array<{ id: TabId; label: string }> = [
  { id: "all", label: "All tours" },
  { id: "circuits", label: "Multi-day circuits" },
  { id: "day-trips", label: "Day trips" },
  { id: "transfers", label: "Airport transfers" },
];

export function ItinerarySwitcher({ defaultTab = "all" }: { defaultTab?: TabId }) {
  const [active, setActive] = useState<TabId>(defaultTab);
  const visibleRoutes =
    active === "all" ? ROUTES : ROUTES.filter((r) => r.category === active);

  return (
    <div>
      <div className="tab-list" role="tablist" aria-label="Tour categories">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            role="tab"
            id={`tab-${cat.id}`}
            aria-selected={active === cat.id}
            aria-controls={`panel-${cat.id}`}
            className="tab-btn"
            onClick={() => setActive(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`panel-${active}`}
        aria-labelledby={`tab-${active}`}
        className="route-cards"
      >
        {visibleRoutes.map((route) => (
          <article key={route.id} className="route-card">
            <div>
              <div className="route-card-meta">
                <span>{route.duration}</span>
                <span>Tour plan shared by guide</span>
              </div>
              <h3>{route.title}</h3>
              <p className="route-card-stops">{route.stops}</p>
              <p className="route-card-note">{route.note}</p>
            </div>
            <div>
              <Link
                href={`/book?route=${encodeURIComponent(route.title)}`}
                className="btn btn--compact"
              >
                Request dates
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
