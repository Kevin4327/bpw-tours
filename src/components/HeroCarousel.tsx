"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { withBasePath } from "@/lib/assets";

interface HeroSlide {
  id: string;
  label: string;
  image: string;
  position: string;
}

const SLIDES: HeroSlide[] = [
  {
    id: "south-coast",
    label: "South Coast",
    image: "/images/hero.jpg",
    position: "center 45%",
  },
  {
    id: "kandy",
    label: "Kandy",
    image: "/images/kandy.jpg",
    position: "center 40%",
  },
  {
    id: "wildlife",
    label: "Yala Wildlife",
    image: "/images/yala-elephants.jpg",
    position: "center 35%",
  },
  {
    id: "tea-plantations",
    label: "Tea Plantations",
    image: "/images/nuwara-eliya-tea.jpg",
    position: "center 50%",
  },
  {
    id: "seafood",
    label: "Coastal Seafood",
    image: "/images/seafood.jpg",
    position: "center 55%",
  },
  {
    id: "sigiriya",
    label: "Sigiriya",
    image: "/images/sigiriya.jpg",
    position: "center 35%",
  },
];

export function HeroCarousel({ children }: { children: React.ReactNode }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (paused || hovered) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [paused, hovered]);

  function prevSlide() {
    setIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }

  function nextSlide() {
    setIndex((prev) => (prev + 1) % SLIDES.length);
  }

  return (
    <div
      className="hero-wrap"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="hero-bg" aria-hidden="true">
        {SLIDES.map((slide, i) => (
          <img
            key={slide.id}
            src={withBasePath(slide.image)}
            alt=""
            className={`hero-slide-img${i === index ? " is-active" : ""}`}
            style={{ objectPosition: slide.position }}
            fetchPriority={i === 0 ? "high" : undefined}
            loading={i === 0 ? "eager" : "lazy"}
          />
        ))}
        <div className="hero-scrim" />
      </div>

      {children}

      <div className="hero-carousel-bar">
        <div className="container hero-carousel-inner">
          <div className="hero-slide-dots" role="tablist" aria-label="Hero showcase slides">
            {SLIDES.map((slide, i) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                className={`hero-slide-pill${i === index ? " is-active" : ""}`}
                onClick={() => setIndex(i)}
              >
                {slide.label}
              </button>
            ))}
          </div>

          <div className="hero-carousel-controls">
            <button
              type="button"
              className="hero-ctrl-btn"
              onClick={prevSlide}
              aria-label="Previous hero image"
            >
              <ChevronLeft size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="hero-ctrl-btn"
              onClick={nextSlide}
              aria-label="Next hero image"
            >
              <ChevronRight size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="hero-ctrl-btn"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Resume slideshow" : "Pause slideshow"}
            >
              {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
