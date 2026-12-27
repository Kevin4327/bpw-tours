"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { Check, Pencil, Plus, Star, Trash2, Upload } from "lucide-react";
import { ROUTES, type DestinationItem, type GalleryItem } from "@/data/tours";
import type { BookingRecord, ReviewItem, VideoMoment } from "@/lib/store";

type AdminTab = "gallery" | "videos" | "destinations" | "reviews" | "bookings";

interface AdminProps {
  initialGallery: GalleryItem[];
  initialDestinations: DestinationItem[];
  initialReviews: ReviewItem[];
  initialBookings: BookingRecord[];
  initialVideos: VideoMoment[];
}

export function AdminDashboard({
  initialGallery,
  initialDestinations,
  initialReviews,
  initialBookings,
  initialVideos,
}: AdminProps) {
  const [tab, setTab] = useState<AdminTab>("gallery");
  const [gallery, setGallery] = useState<GalleryItem[]>(initialGallery);
  const [videos, setVideos] = useState<VideoMoment[]>(initialVideos);
  const [destinations, setDestinations] = useState<DestinationItem[]>(initialDestinations);
  const [reviews, setReviews] = useState<ReviewItem[]>(initialReviews);
  const [bookings, setBookings] = useState<BookingRecord[]>(initialBookings);
  const [banner, setBanner] = useState<string>("");

  // Video form state
  const [vTitle, setVTitle] = useState("");
  const [vLocation, setVLocation] = useState("Sri Lanka");
  const [vDuration, setVDuration] = useState("");
  const [vVideoUrl, setVVideoUrl] = useState("");
  const [vPosterUrl, setVPosterUrl] = useState("/images/hero.jpg");
  const [vRoute, setVRoute] = useState<string>(ROUTES[0].title);

  // Gallery form state
  const [editGalleryId, setEditGalleryId] = useState<string | null>(null);
  const [gTitle, setGTitle] = useState("");
  const [gLocation, setGLocation] = useState("");
  const [gCategory, setGCategory] = useState<GalleryItem["category"]>("culture");
  const [gAspect, setGAspect] = useState<GalleryItem["aspect"]>("landscape");
  const [gRoute, setGRoute] = useState<string>(ROUTES[0].title);
  const [gImage, setGImage] = useState("");
  const [uploading, setUploading] = useState(false);

  // Batch multi-upload state
  const [batchLocation, setBatchLocation] = useState("Sri Lanka");
  const [batchCategory, setBatchCategory] = useState<GalleryItem["category"]>("culture");
  const [batchRoute, setBatchRoute] = useState<string>(ROUTES[0].title);
  const [batchProgress, setBatchProgress] = useState<string>("");

  // Destination form state
  const [editDestId, setEditDestId] = useState<string | null>(null);
  const [dName, setDName] = useState("");
  const [dRegion, setDRegion] = useState("");
  const [dSummary, setDSummary] = useState("");
  const [dMonths, setDMonths] = useState("Dec to Apr");
  const [dRoute, setDRoute] = useState<string>(ROUTES[0].title);
  const [dImage, setDImage] = useState("");

  // Review form state
  const [rAuthor, setRAuthor] = useState("");
  const [rCountry, setRCountry] = useState("");
  const [rRating, setRRating] = useState("5");
  const [rSource, setRSource] = useState<ReviewItem["source"]>("Google");
  const [rTour, setRTour] = useState<string>(ROUTES[0].title);
  const [rComment, setRComment] = useState("");

  async function uploadFile(e: ChangeEvent<HTMLInputElement>, onDone: (url: string) => void) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setBanner("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setBanner(data.error || "Upload failed.");
        return;
      }
      onDone(data.url);
      setBanner(`Uploaded ${file.name} cleanly.`);
    } catch {
      setBanner("Could not upload file.");
    } finally {
      setUploading(false);
    }
  }

  async function handleMultiUpload(e: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setUploading(true);
    setBanner("");
    const added: GalleryItem[] = [];
    let failed = 0;

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      setBatchProgress(`Uploading ${i + 1} of ${files.length}: ${file.name}…`);
      try {
        const fd = new FormData();
        fd.append("file", file);
        const upRes = await fetch("/api/admin/upload", { method: "POST", body: fd });
        const upData = await upRes.json();
        if (!upRes.ok || !upData.ok) {
          failed++;
          continue;
        }

        const cleanTitle =
          file.name
            .replace(/\.[^.]+$/, "")
            .replace(/[-_]+/g, " ")
            .replace(/\b\w/g, (c) => c.toUpperCase())
            .trim() || "Sri Lanka Tour Photo";

        const saveRes = await fetch("/api/admin/gallery", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: cleanTitle,
            location: batchLocation.trim() || "Sri Lanka",
            category: batchCategory,
            aspect: "landscape",
            routeMatch: batchRoute,
            image: upData.url,
          }),
        });
        const saveData = await saveRes.json();
        if (saveRes.ok && saveData.ok) {
          added.push(saveData.item);
        } else {
          failed++;
        }
      } catch {
        failed++;
      }
    }

    if (added.length > 0) {
      setGallery((prev) => [...added.reverse(), ...prev]);
    }
    setBatchProgress("");
    setUploading(false);
    e.target.value = "";
    setBanner(
      failed > 0
        ? `Added ${added.length} photo(s) to gallery (${failed} failed).`
        : `Added ${added.length} photo(s) to gallery.`
    );
  }

  async function addVideoItem(e: FormEvent) {
    e.preventDefault();
    setBanner("");
    const res = await fetch("/api/admin/videos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: vTitle,
        location: vLocation,
        duration: vDuration,
        videoUrl: vVideoUrl,
        posterUrl: vPosterUrl,
        routeMatch: vRoute,
      }),
    });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      setBanner(data.error || "Could not save video.");
      return;
    }
    setVideos((prev) => [data.item, ...prev]);
    setVTitle("");
    setVDuration("");
    setVVideoUrl("");
    setBanner("Added new video moment to Gallery.");
  }

  async function deleteVideoItem(id: string) {
    const res = await fetch(`/api/admin/videos?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setVideos((prev) => prev.filter((v) => v.id !== id));
      setBanner("Deleted video moment.");
    }
  }

  // Gallery CRUD
  function resetGalleryForm() {
    setEditGalleryId(null);
    setGTitle("");
    setGLocation("");
    setGCategory("culture");
    setGAspect("landscape");
    setGRoute(ROUTES[0].title);
    setGImage("");
  }

  async function saveGalleryItem(e: FormEvent) {
    e.preventDefault();
    setBanner("");
    const method = editGalleryId ? "PUT" : "POST";
    const payload = {
      id: editGalleryId || undefined,
      title: gTitle,
      location: gLocation,
      category: gCategory,
      aspect: gAspect,
      routeMatch: gRoute,
      image: gImage,
    };

    const res = await fetch("/api/admin/gallery", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      setBanner(data.error || "Could not save gallery image.");
      return;
    }

    if (editGalleryId) {
      setGallery((prev) => prev.map((i) => (i.id === editGalleryId ? data.item : i)));
      setBanner("Updated gallery image.");
    } else {
      setGallery((prev) => [data.item, ...prev]);
      setBanner("Added new gallery image.");
    }
    resetGalleryForm();
  }

  async function deleteGalleryItem(id: string) {
    const res = await fetch(`/api/admin/gallery?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setGallery((prev) => prev.filter((i) => i.id !== id));
      if (editGalleryId === id) resetGalleryForm();
      setBanner("Deleted gallery image.");
    }
  }

  function startEditGallery(item: GalleryItem) {
    setEditGalleryId(item.id);
    setGTitle(item.title);
    setGLocation(item.location);
    setGCategory(item.category);
    setGAspect(item.aspect);
    setGRoute(item.routeMatch);
    setGImage(item.image);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Destination CRUD
  function resetDestForm() {
    setEditDestId(null);
    setDName("");
    setDRegion("");
    setDSummary("");
    setDMonths("Dec to Apr");
    setDRoute(ROUTES[0].title);
    setDImage("");
  }

  async function saveDestItem(e: FormEvent) {
    e.preventDefault();
    setBanner("");
    const method = editDestId ? "PUT" : "POST";
    const payload = {
      id: editDestId || undefined,
      name: dName,
      region: dRegion,
      summary: dSummary,
      bestMonths: dMonths,
      routeMatch: dRoute,
      image: dImage,
    };

    const res = await fetch("/api/admin/destinations", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      setBanner(data.error || "Could not save place.");
      return;
    }

    if (editDestId) {
      setDestinations((prev) => prev.map((i) => (i.id === editDestId ? data.item : i)));
      setBanner("Updated destination.");
    } else {
      setDestinations((prev) => [...prev, data.item]);
      setBanner("Added new place to visit.");
    }
    resetDestForm();
  }

  async function deleteDestItem(id: string) {
    const res = await fetch(`/api/admin/destinations?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setDestinations((prev) => prev.filter((i) => i.id !== id));
      if (editDestId === id) resetDestForm();
      setBanner("Deleted destination.");
    }
  }

  function startEditDest(item: DestinationItem) {
    setEditDestId(item.id);
    setDName(item.name);
    setDRegion(item.region);
    setDSummary(item.summary);
    setDMonths(item.bestMonths);
    setDRoute(item.routeMatch);
    setDImage(item.image);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Reviews CRUD
  async function addReview(e: FormEvent) {
    e.preventDefault();
    setBanner("");
    const res = await fetch("/api/admin/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        author: rAuthor,
        country: rCountry,
        rating: Number(rRating),
        source: rSource,
        tour: rTour,
        comment: rComment,
        approved: true,
      }),
    });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      setBanner(data.error || "Could not add review.");
      return;
    }
    setReviews((prev) => [data.item, ...prev]);
    setRAuthor("");
    setRCountry("");
    setRComment("");
    setBanner("Published new review.");
  }

  async function toggleApproveReview(item: ReviewItem) {
    const res = await fetch("/api/admin/reviews", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: item.id, approved: !item.approved }),
    });
    const data = await res.json();
    if (res.ok && data.ok) {
      setReviews((prev) => prev.map((r) => (r.id === item.id ? data.item : r)));
      setBanner(data.item.approved ? "Review approved and live." : "Review hidden.");
    }
  }

  async function deleteReview(id: string) {
    const res = await fetch(`/api/admin/reviews?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setReviews((prev) => prev.filter((r) => r.id !== id));
      setBanner("Deleted review.");
    }
  }

  async function removeBooking(reference: string) {
    const res = await fetch(`/api/admin/bookings?reference=${encodeURIComponent(reference)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setBookings((prev) => prev.filter((b) => b.reference !== reference));
      setBanner(`Removed booking ${reference}.`);
    }
  }

  return (
    <div className="admin-shell">
      <div className="admin-topbar">
        <div className="tab-list" style={{ marginBottom: 0 }}>
          <button
            type="button"
            className="tab-btn"
            aria-selected={tab === "gallery"}
            onClick={() => setTab("gallery")}
          >
            Gallery Images ({gallery.length})
          </button>
          <button
            type="button"
            className="tab-btn"
            aria-selected={tab === "videos"}
            onClick={() => setTab("videos")}
          >
            Videos ({videos.length})
          </button>
          <button
            type="button"
            className="tab-btn"
            aria-selected={tab === "destinations"}
            onClick={() => setTab("destinations")}
          >
            Places to Visit ({destinations.length})
          </button>
          <button
            type="button"
            className="tab-btn"
            aria-selected={tab === "reviews"}
            onClick={() => setTab("reviews")}
          >
            Reviews ({reviews.length})
          </button>
          <button
            type="button"
            className="tab-btn"
            aria-selected={tab === "bookings"}
            onClick={() => setTab("bookings")}
          >
            Bookings ({bookings.length})
          </button>
        </div>

        <div className="admin-quick-links">
          <Link href="/gallery" className="btn btn--compact">
            View Gallery
          </Link>
          <Link href="/destinations" className="btn btn--compact">
            View Destinations
          </Link>
        </div>
      </div>

      {banner && (
        <p className="admin-banner" role="status">
          {banner}
        </p>
      )}

      {/* TAB 1: GALLERY IMAGES */}
      {tab === "gallery" && (
        <div className="admin-grid">
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-lg)" }}>
            <div className="booking-form">
              <h3>Quick Multi-Photo Upload</h3>
              <p style={{ fontSize: "var(--text-xs)", color: "var(--color-muted)", marginTop: "var(--space-2xs)" }}>
                Select multiple photos at once—each one uploads and publishes to the Gallery automatically.
              </p>

              <div className="form-grid" style={{ marginTop: "var(--space-md)" }}>
                <div className="field">
                  <label htmlFor="b-location">Default location</label>
                  <input
                    id="b-location"
                    type="text"
                    value={batchLocation}
                    onChange={(e) => setBatchLocation(e.target.value)}
                    placeholder="Sigiriya, Ella, Mirissa…"
                  />
                </div>
                <div className="field">
                  <label htmlFor="b-category">Category</label>
                  <select
                    id="b-category"
                    value={batchCategory}
                    onChange={(e) => setBatchCategory(e.target.value as GalleryItem["category"])}
                  >
                    <option value="culture">Culture &amp; Heritage</option>
                    <option value="highlands">Hill Country</option>
                    <option value="coast-wildlife">Coast &amp; Wildlife</option>
                  </select>
                </div>
                <div className="field field--full">
                  <label htmlFor="b-route">Matching tour</label>
                  <select
                    id="b-route"
                    value={batchRoute}
                    onChange={(e) => setBatchRoute(e.target.value)}
                  >
                    {ROUTES.map((r) => (
                      <option key={r.id} value={r.title}>
                        {r.title}
                      </option>
                    ))}
                    <option value="Custom Sri Lanka itinerary">Custom Sri Lanka itinerary</option>
                  </select>
                </div>
                <div className="field field--full">
                  <label className="upload-drop">
                    <Upload size={18} aria-hidden="true" />
                    <span>
                      {batchProgress || "Select multiple JPG, PNG or WebP photos"}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      disabled={uploading}
                      style={{ display: "none" }}
                      onChange={handleMultiUpload}
                    />
                  </label>
                </div>
              </div>
            </div>

            <form className="booking-form" onSubmit={saveGalleryItem}>
            <h3>{editGalleryId ? "Edit Gallery Photo" : "Add New Gallery Photo"}</h3>
            <div className="form-grid" style={{ marginTop: "var(--space-md)" }}>
              <div className="field field--full">
                <label htmlFor="g-upload">Upload image from computer</label>
                <label className="upload-drop">
                  <Upload size={18} aria-hidden="true" />
                  <span>{uploading ? "Uploading…" : "Choose JPG, PNG or WebP image"}</span>
                  <input
                    id="g-upload"
                    type="file"
                    accept="image/*"
                    style={{ display: "none" }}
                    onChange={(e) => uploadFile(e, setGImage)}
                  />
                </label>
              </div>

              <div className="field field--full">
                <label htmlFor="g-image">Image URL (auto-filled on upload)</label>
                <input
                  id="g-image"
                  type="text"
                  required
                  placeholder="/api/uploads/... or /images/..."
                  value={gImage}
                  onChange={(e) => setGImage(e.target.value)}
                />
              </div>

              {gImage && (
                <div className="field field--full">
                  <img src={gImage} alt="Preview" className="admin-preview-img" />
                </div>
              )}

              <div className="field">
                <label htmlFor="g-title">Photo title</label>
                <input
                  id="g-title"
                  type="text"
                  required
                  placeholder="Sunset over Ella Rock"
                  value={gTitle}
                  onChange={(e) => setGTitle(e.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="g-location">Location</label>
                <input
                  id="g-location"
                  type="text"
                  required
                  placeholder="Ella, Hill Country"
                  value={gLocation}
                  onChange={(e) => setGLocation(e.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="g-category">Category</label>
                <select
                  id="g-category"
                  value={gCategory}
                  onChange={(e) => setGCategory(e.target.value as GalleryItem["category"])}
                >
                  <option value="culture">Culture &amp; Heritage</option>
                  <option value="highlands">Hill Country</option>
                  <option value="coast-wildlife">Coast &amp; Wildlife</option>
                </select>
              </div>

              <div className="field">
                <label htmlFor="g-aspect">Tile size</label>
                <select
                  id="g-aspect"
                  value={gAspect}
                  onChange={(e) => setGAspect(e.target.value as GalleryItem["aspect"])}
                >
                  <option value="landscape">Wide landscape</option>
                  <option value="portrait">Standard tile</option>
                </select>
              </div>

              <div className="field field--full">
                <label htmlFor="g-route">Matching tour</label>
                <select
                  id="g-route"
                  value={gRoute}
                  onChange={(e) => setGRoute(e.target.value)}
                >
                  {ROUTES.map((r) => (
                    <option key={r.id} value={r.title}>
                      {r.title}
                    </option>
                  ))}
                  <option value="Custom Sri Lanka itinerary">Custom Sri Lanka itinerary</option>
                </select>
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn--primary" disabled={uploading}>
                <Plus size={16} aria-hidden="true" />
                <span>{editGalleryId ? "Save changes" : "Add to gallery"}</span>
              </button>
              {editGalleryId && (
                <button type="button" className="btn" onClick={resetGalleryForm}>
                  Cancel edit
                </button>
              )}
            </div>
          </form>
          </div>

          <div className="admin-list">
            {gallery.map((item) => (
              <div key={item.id} className="admin-item-card">
                <img src={item.image} alt={item.title} className="admin-thumb" />
                <div className="admin-item-info">
                  <strong>{item.title}</strong>
                  <span>
                    {item.location} ({item.category})
                  </span>
                </div>
                <div className="admin-item-actions">
                  <button
                    type="button"
                    className="btn btn--compact"
                    onClick={() => startEditGallery(item)}
                    aria-label={`Edit ${item.title}`}
                  >
                    <Pencil size={15} aria-hidden="true" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn--compact btn--danger"
                    onClick={() => deleteGalleryItem(item.id)}
                    aria-label={`Delete ${item.title}`}
                  >
                    <Trash2 size={15} aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 1B: VIDEO MOMENTS */}
      {tab === "videos" && (
        <div className="admin-grid">
          <form className="booking-form" onSubmit={addVideoItem}>
            <h3>Add New Video Moment</h3>
            <p style={{ fontSize: "var(--text-xs)", color: "var(--color-muted)", marginTop: "var(--space-2xs)" }}>
              Upload MP4/WebM clips up to 50 MB plus a lightweight poster thumbnail—videos only stream when visitors click play.
            </p>
            <div className="form-grid" style={{ marginTop: "var(--space-md)" }}>
              <div className="field field--full">
                <label htmlFor="v-upload">Upload video file (MP4 / WebM)</label>
                <label className="upload-drop">
                  <Upload size={18} aria-hidden="true" />
                  <span>{uploading ? "Uploading…" : "Choose MP4 or WebM video"}</span>
                  <input
                    id="v-upload"
                    type="file"
                    accept="video/mp4,video/webm,video/quicktime"
                    style={{ display: "none" }}
                    onChange={(e) => uploadFile(e, setVVideoUrl)}
                  />
                </label>
              </div>
              <div className="field field--full">
                <label htmlFor="v-url">Video URL</label>
                <input
                  id="v-url"
                  type="text"
                  required
                  placeholder="/api/uploads/...mp4 or Cloudflare R2 URL"
                  value={vVideoUrl}
                  onChange={(e) => setVVideoUrl(e.target.value)}
                />
              </div>
              <div className="field field--full">
                <label htmlFor="v-poster-upload">Upload poster thumbnail (JPG / WebP)</label>
                <label className="upload-drop">
                  <Upload size={18} aria-hidden="true" />
                  <span>{uploading ? "Uploading…" : "Choose poster image"}</span>
                  <input
                    id="v-poster-upload"
                    type="file"
                    accept="image/*"
                    style={{ display: "none" }}
                    onChange={(e) => uploadFile(e, setVPosterUrl)}
                  />
                </label>
              </div>
              <div className="field">
                <label htmlFor="v-title">Video title</label>
                <input
                  id="v-title"
                  type="text"
                  required
                  placeholder="Yala Leopard Sighting"
                  value={vTitle}
                  onChange={(e) => setVTitle(e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="v-location">Location</label>
                <input
                  id="v-location"
                  type="text"
                  value={vLocation}
                  onChange={(e) => setVLocation(e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="v-duration">Duration (e.g. 0:25)</label>
                <input
                  id="v-duration"
                  type="text"
                  placeholder="0:25"
                  value={vDuration}
                  onChange={(e) => setVDuration(e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="v-route">Matching tour</label>
                <select id="v-route" value={vRoute} onChange={(e) => setVRoute(e.target.value)}>
                  {ROUTES.map((r) => (
                    <option key={r.id} value={r.title}>
                      {r.title}
                    </option>
                  ))}
                  <option value="Custom Sri Lanka itinerary">Custom Sri Lanka itinerary</option>
                </select>
              </div>
            </div>
            <div className="form-actions">
              <button type="submit" className="btn btn--primary" disabled={uploading}>
                <Plus size={16} aria-hidden="true" />
                <span>Add video moment</span>
              </button>
            </div>
          </form>

          <div className="admin-list">
            {videos.map((vid) => (
              <div key={vid.id} className="admin-item-card">
                <img src={vid.posterUrl} alt={vid.title} className="admin-thumb" />
                <div className="admin-item-info">
                  <strong>{vid.title}</strong>
                  <span>
                    {vid.location} {vid.duration ? `(${vid.duration})` : ""}
                  </span>
                </div>
                <div className="admin-item-actions">
                  <button
                    type="button"
                    className="btn btn--compact btn--danger"
                    onClick={() => deleteVideoItem(vid.id)}
                    aria-label={`Delete ${vid.title}`}
                  >
                    <Trash2 size={15} aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: PLACES TO VISIT */}
      {tab === "destinations" && (
        <div className="admin-grid">
          <form className="booking-form" onSubmit={saveDestItem}>
            <h3>{editDestId ? "Edit Place to Visit" : "Add New Place to Visit"}</h3>
            <div className="form-grid" style={{ marginTop: "var(--space-md)" }}>
              <div className="field field--full">
                <label htmlFor="d-upload">Upload place photo</label>
                <label className="upload-drop">
                  <Upload size={18} aria-hidden="true" />
                  <span>{uploading ? "Uploading…" : "Choose JPG, PNG or WebP image"}</span>
                  <input
                    id="d-upload"
                    type="file"
                    accept="image/*"
                    style={{ display: "none" }}
                    onChange={(e) => uploadFile(e, setDImage)}
                  />
                </label>
              </div>

              <div className="field field--full">
                <label htmlFor="d-image">Image URL</label>
                <input
                  id="d-image"
                  type="text"
                  required
                  value={dImage}
                  onChange={(e) => setDImage(e.target.value)}
                />
              </div>

              {dImage && (
                <div className="field field--full">
                  <img src={dImage} alt="Preview" className="admin-preview-img" />
                </div>
              )}

              <div className="field">
                <label htmlFor="d-name">Place name</label>
                <input
                  id="d-name"
                  type="text"
                  required
                  placeholder="Yala National Park"
                  value={dName}
                  onChange={(e) => setDName(e.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="d-region">Region</label>
                <input
                  id="d-region"
                  type="text"
                  required
                  placeholder="Southern Province"
                  value={dRegion}
                  onChange={(e) => setDRegion(e.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="d-months">Best months</label>
                <input
                  id="d-months"
                  type="text"
                  value={dMonths}
                  onChange={(e) => setDMonths(e.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="d-route">Suggested tour</label>
                <select id="d-route" value={dRoute} onChange={(e) => setDRoute(e.target.value)}>
                  {ROUTES.map((r) => (
                    <option key={r.id} value={r.title}>
                      {r.title}
                    </option>
                  ))}
                  <option value="Custom Sri Lanka itinerary">Custom Sri Lanka itinerary</option>
                </select>
              </div>

              <div className="field field--full">
                <label htmlFor="d-summary">Short description</label>
                <textarea
                  id="d-summary"
                  required
                  placeholder="What makes this place worth visiting?"
                  value={dSummary}
                  onChange={(e) => setDSummary(e.target.value)}
                />
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn--primary" disabled={uploading}>
                <Plus size={16} aria-hidden="true" />
                <span>{editDestId ? "Save place" : "Add place"}</span>
              </button>
              {editDestId && (
                <button type="button" className="btn" onClick={resetDestForm}>
                  Cancel edit
                </button>
              )}
            </div>
          </form>

          <div className="admin-list">
            {destinations.map((dest) => (
              <div key={dest.id} className="admin-item-card">
                <img src={dest.image} alt={dest.name} className="admin-thumb" />
                <div className="admin-item-info">
                  <strong>{dest.name}</strong>
                  <span>
                    {dest.region} — Best: {dest.bestMonths}
                  </span>
                </div>
                <div className="admin-item-actions">
                  <button
                    type="button"
                    className="btn btn--compact"
                    onClick={() => startEditDest(dest)}
                  >
                    <Pencil size={15} aria-hidden="true" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn--compact btn--danger"
                    onClick={() => deleteDestItem(dest.id)}
                  >
                    <Trash2 size={15} aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: REVIEWS */}
      {tab === "reviews" && (
        <div className="admin-grid">
          <form className="booking-form" onSubmit={addReview}>
            <h3>Add a Traveller Review</h3>
            <div className="form-grid" style={{ marginTop: "var(--space-md)" }}>
              <div className="field">
                <label htmlFor="ar-author">Guest name</label>
                <input
                  id="ar-author"
                  type="text"
                  required
                  value={rAuthor}
                  onChange={(e) => setRAuthor(e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="ar-country">Country</label>
                <input
                  id="ar-country"
                  type="text"
                  placeholder="UK, Germany, Australia…"
                  value={rCountry}
                  onChange={(e) => setRCountry(e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="ar-rating">Rating</label>
                <select id="ar-rating" value={rRating} onChange={(e) => setRRating(e.target.value)}>
                  <option value="5">5 stars</option>
                  <option value="4">4 stars</option>
                  <option value="3">3 stars</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="ar-source">Source</label>
                <select
                  id="ar-source"
                  value={rSource}
                  onChange={(e) => setRSource(e.target.value as ReviewItem["source"])}
                >
                  <option value="Guest Diary">Guest Diary</option>
                  <option value="Google">Google</option>
                  <option value="Booking.com">Booking.com</option>
                  <option value="Direct">Direct</option>
                </select>
              </div>
              <div className="field field--full">
                <label htmlFor="ar-tour">Tour taken</label>
                <select id="ar-tour" value={rTour} onChange={(e) => setRTour(e.target.value)}>
                  {ROUTES.map((r) => (
                    <option key={r.id} value={r.title}>
                      {r.title}
                    </option>
                  ))}
                  <option value="Custom Sri Lanka Tour">Custom Sri Lanka Tour</option>
                </select>
              </div>
              <div className="field field--full">
                <label htmlFor="ar-comment">Review quote</label>
                <textarea
                  id="ar-comment"
                  required
                  value={rComment}
                  onChange={(e) => setRComment(e.target.value)}
                />
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn--primary">
                <Plus size={16} aria-hidden="true" />
                <span>Publish review</span>
              </button>
            </div>
          </form>

          <div className="admin-list">
            {reviews.length === 0 ? (
              <div className="reviews-empty">
                <p>No reviews yet. Add real guest reviews on the left, or approve guest submissions here.</p>
              </div>
            ) : (
              reviews.map((rev) => (
                <div key={rev.id} className="admin-item-card admin-item-card--col">
                  <div className="admin-review-head">
                    <div>
                      <strong>{rev.author}</strong>{" "}
                      <span className="admin-muted">
                        ({rev.country || "Guest"}, {rev.source})
                      </span>
                    </div>
                    <span className={`admin-badge${rev.approved ? " is-live" : ""}`}>
                      {rev.approved ? "Published" : "Pending"}
                    </span>
                  </div>
                  <div className="review-stars">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} size={14} fill="currentColor" aria-hidden="true" />
                    ))}
                  </div>
                  <p style={{ fontSize: "var(--text-sm)", color: "var(--color-ink-2)" }}>
                    “{rev.comment}”
                  </p>
                  <div className="admin-item-actions">
                    <button
                      type="button"
                      className="btn btn--compact"
                      onClick={() => toggleApproveReview(rev)}
                    >
                      <Check size={15} aria-hidden="true" />
                      <span>{rev.approved ? "Hide" : "Approve"}</span>
                    </button>
                    <button
                      type="button"
                      className="btn btn--compact btn--danger"
                      onClick={() => deleteReview(rev.id)}
                    >
                      <Trash2 size={15} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 4: BOOKINGS */}
      {tab === "bookings" && (
        <div className="admin-list">
          {bookings.length === 0 ? (
            <div className="reviews-empty">
              <p>No booking requests logged yet.</p>
            </div>
          ) : (
            bookings.map((b) => (
              <div key={b.reference} className="admin-item-card admin-item-card--col">
                <div className="admin-review-head">
                  <strong>
                    {b.reference} — {b.route}
                  </strong>
                  <span className="admin-muted">Start: {b.arrivalDate}</span>
                </div>
                <p style={{ fontSize: "var(--text-sm)", color: "var(--color-ink-2)" }}>
                  {b.name} ({b.email}
                  {b.phone ? `, ${b.phone}` : ""}) | {b.guests} travellers | Pickup:{" "}
                  {b.pickupLocation}
                </p>
                {b.notes && (
                  <p style={{ fontSize: "var(--text-xs)", color: "var(--color-muted)" }}>
                    Notes: {b.notes}
                  </p>
                )}
                <div className="admin-item-actions">
                  <button
                    type="button"
                    className="btn btn--compact btn--danger"
                    onClick={() => removeBooking(b.reference)}
                  >
                    <Trash2 size={15} aria-hidden="true" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
