"use client";

import { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";
import type L from "leaflet";
import { MapPin, Navigation } from "lucide-react";
import type { DestinationItem } from "@/data/tours";
import { withBasePath } from "@/lib/assets";

const BASE_COORDS: [number, number] = [6.7747, 80.0297]; // Godigamuwa, Gonapola

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function makePinSvg(fill: string): string {
  return `<svg width="28" height="36" viewBox="0 0 28 36" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M14 1C6.82 1 1 6.82 1 14C1 23.75 14 35 14 35C14 35 27 23.75 27 14C27 6.82 21.18 1 14 1Z" fill="${fill}" stroke="#ffffff" stroke-width="2"/>
    <circle cx="14" cy="13.5" r="4.5" fill="#ffffff"/>
  </svg>`;
}

export function SriLankaMap({ destinations }: { destinations: DestinationItem[] }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Map<string, L.Marker>>(new Map());
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const mapped = destinations.filter(
    (d): d is DestinationItem & { lat: number; lng: number } =>
      typeof d.lat === "number" && typeof d.lng === "number"
  );

  useEffect(() => {
    let cancelled = false;

    async function initMap() {
      if (!containerRef.current || mapRef.current) return;
      const leaflet = await import("leaflet");
      if (cancelled || !containerRef.current) return;

      const map = leaflet.map(containerRef.current, {
        center: [7.0, 80.55],
        zoom: 8,
        scrollWheelZoom: false,
      });

      leaflet
        .tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
          maxZoom: 18,
        })
        .addTo(map);

      const destIcon = leaflet.divIcon({
        html: makePinSvg("#9c8428"),
        className: "bpw-map-pin",
        iconSize: [28, 36],
        iconAnchor: [14, 35],
        popupAnchor: [0, -32],
      });

      const baseIcon = leaflet.divIcon({
        html: makePinSvg("#1c1a17"),
        className: "bpw-map-pin",
        iconSize: [28, 36],
        iconAnchor: [14, 35],
        popupAnchor: [0, -32],
      });

      // BPW Tours Base pin
      leaflet
        .marker(BASE_COORDS, { icon: baseIcon })
        .addTo(map)
        .bindPopup(
          `<div class="bpw-popup">
            <span class="bpw-popup-region">Operating Base</span>
            <strong>BPW Tours — Gonapola</strong>
            <p>No. 74, 2nd Mile Post, Godigamuwa, Gonapola. Private Toyota Prius pickup across Sri Lanka.</p>
          </div>`
        );

      const bounds = leaflet.latLngBounds([BASE_COORDS]);

      for (const dest of mapped) {
        const bookHref = withBasePath(`/book?route=${encodeURIComponent(dest.routeMatch)}`);
        const imgSrc = withBasePath(dest.image);
        const marker = leaflet
          .marker([dest.lat, dest.lng], { icon: destIcon })
          .addTo(map)
          .bindPopup(
            `<div class="bpw-popup">
              <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(dest.name)}" class="bpw-popup-img" />
              <span class="bpw-popup-region">${escapeHtml(dest.region)}</span>
              <strong>${escapeHtml(dest.name)}</strong>
              <p>${escapeHtml(dest.summary)}</p>
              <a href="${escapeHtml(bookHref)}" class="bpw-popup-link">Plan a trip here</a>
            </div>`,
            { maxWidth: 250 }
          );

        marker.on("click", () => setSelectedId(dest.id));
        markersRef.current.set(dest.id, marker);
        bounds.extend([dest.lat, dest.lng]);
      }

      map.fitBounds(bounds, { padding: [36, 36] });
      mapRef.current = map;
    }

    initMap();

    return () => {
      cancelled = true;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
      markersRef.current.clear();
    };
  }, [mapped]);

  function focusDestination(dest: DestinationItem & { lat: number; lng: number }) {
    setSelectedId(dest.id);
    const map = mapRef.current;
    const marker = markersRef.current.get(dest.id);
    if (map && marker) {
      map.flyTo([dest.lat, dest.lng], 11, { duration: 0.7 });
      marker.openPopup();
    }
  }

  function resetView() {
    setSelectedId(null);
    const map = mapRef.current;
    if (map) {
      map.flyTo([7.0, 80.55], 8, { duration: 0.7 });
      map.closePopup();
    }
  }

  return (
    <div className="srilanka-map-shell">
      <div className="srilanka-map-canvas" ref={containerRef} aria-label="Interactive map of Sri Lanka tour destinations" />

      <aside className="srilanka-map-sidebar">
        <div className="srilanka-map-sidebar-head">
          <div>
            <h3>{mapped.length} Destinations Mapped</h3>
            <p>Tap any place to fly to its pin.</p>
          </div>
          <button type="button" className="btn btn--compact" onClick={resetView}>
            <Navigation size={14} aria-hidden="true" />
            <span>Full island</span>
          </button>
        </div>

        <ul className="srilanka-map-list">
          {mapped.map((dest) => (
            <li key={dest.id}>
              <button
                type="button"
                className={`srilanka-map-item${selectedId === dest.id ? " is-active" : ""}`}
                onClick={() => focusDestination(dest)}
              >
                <MapPin size={15} className="srilanka-map-item-icon" aria-hidden="true" />
                <span>
                  <strong>{dest.name}</strong>
                  <small>{dest.region}</small>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
