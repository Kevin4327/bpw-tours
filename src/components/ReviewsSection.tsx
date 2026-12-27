"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { BookOpen, ChevronLeft, ChevronRight, Pause, Play, Star } from "lucide-react";
import type { ReviewItem } from "@/lib/store";
import { ROUTES } from "@/data/tours";

export function ReviewsSection({ reviews }: { reviews: ReviewItem[] }) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);

  const [showForm, setShowForm] = useState(false);
  const [author, setAuthor] = useState("");
  const [country, setCountry] = useState("");
  const [rating, setRating] = useState("5");
  const [tour, setTour] = useState<string>(ROUTES[0].title);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);

  function scrollDiary(direction: -1 | 1) {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.min(420, el.clientWidth * 0.85);
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (direction === 1 && el.scrollLeft >= maxScroll - 16) {
      el.scrollTo({ left: 0, behavior: "smooth" });
    } else if (direction === -1 && el.scrollLeft <= 16) {
      el.scrollTo({ left: maxScroll, behavior: "smooth" });
    } else {
      el.scrollBy({ left: direction * step, behavior: "smooth" });
    }
  }

  useEffect(() => {
    if (reviews.length <= 1 || paused || hovered) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      scrollDiary(1);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [reviews.length, paused, hovered]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);

    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          author,
          country,
          rating: Number(rating),
          tour,
          comment,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus({ ok: false, message: data.error || "Could not submit your review." });
        return;
      }
      setStatus({
        ok: true,
        message: "Thank you. Your guestbook note has been received and will appear once approved.",
      });
      setAuthor("");
      setCountry("");
      setComment("");
    } catch {
      setStatus({ ok: false, message: "Could not reach the server. Please try again." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="reviews" className="section section--tinted">
      <div className="container">
        <div className="section-header">
          <div>
            <h2>From Brian’s Guest Diary</h2>
            <p>
              Real notes handwritten by travellers in Brian’s tour diary after exploring Sri Lanka together.
            </p>
          </div>

          <div className="diary-header-actions">
            {reviews.length > 1 && (
              <div className="diary-nav-controls">
                <button
                  type="button"
                  className="diary-ctrl-btn"
                  onClick={() => scrollDiary(-1)}
                  aria-label="Previous diary page"
                >
                  <ChevronLeft size={18} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="diary-ctrl-btn"
                  onClick={() => scrollDiary(1)}
                  aria-label="Next diary page"
                >
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="diary-ctrl-btn"
                  onClick={() => setPaused((p) => !p)}
                  aria-label={paused ? "Resume diary carousel" : "Pause diary carousel"}
                >
                  {paused ? (
                    <Play size={15} aria-hidden="true" />
                  ) : (
                    <Pause size={15} aria-hidden="true" />
                  )}
                </button>
              </div>
            )}

            <button
              type="button"
              className="btn btn--compact"
              onClick={() => setShowForm((prev) => !prev)}
            >
              {showForm ? "Close guestbook form" : "Sign the guestbook"}
            </button>
          </div>
        </div>

        {reviews.length > 0 ? (
          <div
            ref={trackRef}
            className="diary-carousel"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            tabIndex={0}
            aria-label="Brian's Guest Diary testimonials"
          >
            {reviews.map((rev, idx) => (
              <article key={rev.id} className="diary-page">
                <div className="diary-page-head">
                  <span className="diary-entry-stamp">
                    <BookOpen size={13} aria-hidden="true" />
                    <span>
                      {rev.source === "Guest Diary"
                        ? `Guest Diary · Page ${idx + 1}`
                        : rev.source}
                    </span>
                  </span>
                  <div className="review-stars" aria-label={`${rev.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        fill={i < rev.rating ? "currentColor" : "none"}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>

                <div className="diary-body">
                  {rev.comment.split("\n\n").map((para, pIdx) => (
                    <p key={pIdx}>{para}</p>
                  ))}
                </div>

                <div className="diary-signature">
                  <strong className="diary-handwriting">— {rev.author}</strong>
                  <span>{[rev.country, rev.tour].filter(Boolean).join(" · ")}</span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="reviews-empty">
            <p>No guestbook notes published yet.</p>
          </div>
        )}

        {showForm && (
          <form className="review-form" onSubmit={handleSubmit} noValidate>
            <h3>Sign Brian’s Guestbook</h3>
            <div className="form-grid" style={{ marginTop: "var(--space-md)" }}>
              <div className="field">
                <label htmlFor="rev-author">Your name</label>
                <input
                  id="rev-author"
                  type="text"
                  required
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="rev-country">City / Country (optional)</label>
                <input
                  id="rev-country"
                  type="text"
                  placeholder="London, UK · San Francisco, USA…"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="rev-rating">Rating</label>
                <select
                  id="rev-rating"
                  value={rating}
                  onChange={(e) => setRating(e.target.value)}
                >
                  <option value="5">5 stars</option>
                  <option value="4">4 stars</option>
                  <option value="3">3 stars</option>
                  <option value="2">2 stars</option>
                  <option value="1">1 star</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="rev-tour">Tour taken</label>
                <select
                  id="rev-tour"
                  value={tour}
                  onChange={(e) => setTour(e.target.value)}
                >
                  {ROUTES.map((r) => (
                    <option key={r.id} value={r.title}>
                      {r.title}
                    </option>
                  ))}
                  <option value="Custom Sri Lanka Tour">Custom Sri Lanka Tour</option>
                </select>
              </div>
              <div className="field field--full">
                <label htmlFor="rev-comment">Your note for Brian</label>
                <textarea
                  id="rev-comment"
                  required
                  placeholder="Share your favourite memories from travelling across Sri Lanka with Brian…"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                />
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn--primary" disabled={submitting}>
                {submitting ? "Submitting…" : "Submit guestbook note"}
              </button>
            </div>

            {status && (
              <p
                className={`form-status${status.ok ? "" : " form-status--error"}`}
                aria-live="polite"
              >
                {status.message}
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}
