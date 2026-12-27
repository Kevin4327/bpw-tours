import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  DESTINATIONS,
  GALLERY_ITEMS,
  type DestinationItem,
  type GalleryItem,
} from "@/data/tours";

export interface ReviewItem {
  id: string;
  author: string;
  country: string;
  rating: number;
  tour: string;
  source: "Guest Diary" | "Direct" | "Google" | "Booking.com";
  comment: string;
  date: string;
  approved: boolean;
}

export interface BookingRecord {
  reference: string;
  createdAt: string;
  name: string;
  email: string;
  phone: string;
  arrivalDate: string;
  guests: string;
  route: string;
  pickupLocation: string;
  notes: string;
}

export interface VideoMoment {
  id: string;
  title: string;
  location: string;
  duration: string;
  videoUrl: string;
  posterUrl: string;
  routeMatch: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
export const UPLOADS_DIR = path.join(DATA_DIR, "uploads");

async function ensureDir(dir: string) {
  await mkdir(dir, { recursive: true });
}

async function readJsonFile<T>(filename: string, fallback: T): Promise<T> {
  await ensureDir(DATA_DIR);
  const fullPath = path.join(DATA_DIR, filename);
  try {
    const raw = await readFile(fullPath, "utf8");
    return JSON.parse(raw) as T;
  } catch {
    await writeFile(fullPath, JSON.stringify(fallback, null, 2), "utf8");
    return fallback;
  }
}

async function writeJsonFile<T>(filename: string, data: T): Promise<void> {
  await ensureDir(DATA_DIR);
  const fullPath = path.join(DATA_DIR, filename);
  await writeFile(fullPath, JSON.stringify(data, null, 2), "utf8");
}

// Gallery
export async function getGallery(): Promise<GalleryItem[]> {
  return readJsonFile<GalleryItem[]>("gallery.json", GALLERY_ITEMS);
}

export async function saveGallery(items: GalleryItem[]): Promise<void> {
  await writeJsonFile("gallery.json", items);
}

// Destinations (Places to visit)
export async function getDestinations(): Promise<DestinationItem[]> {
  return readJsonFile<DestinationItem[]>("destinations.json", DESTINATIONS);
}

export async function saveDestinations(items: DestinationItem[]): Promise<void> {
  await writeJsonFile("destinations.json", items);
}

// Reviews (starts empty — never invents fake testimonials; add real ones in /admin or via Leave a Review)
export async function getReviews(onlyApproved = false): Promise<ReviewItem[]> {
  const all = await readJsonFile<ReviewItem[]>("reviews.json", []);
  return onlyApproved ? all.filter((r) => r.approved) : all;
}

export async function saveReviews(items: ReviewItem[]): Promise<void> {
  await writeJsonFile("reviews.json", items);
}

// Video Moments
export async function getVideos(): Promise<VideoMoment[]> {
  return readJsonFile<VideoMoment[]>("videos.json", []);
}

export async function saveVideos(items: VideoMoment[]): Promise<void> {
  await writeJsonFile("videos.json", items);
}

// Bookings (from bookings.jsonl)
export async function getBookings(): Promise<BookingRecord[]> {
  await ensureDir(DATA_DIR);
  const fullPath = path.join(DATA_DIR, "bookings.jsonl");
  try {
    const raw = await readFile(fullPath, "utf8");
    return raw
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => JSON.parse(line) as BookingRecord)
      .reverse();
  } catch {
    return [];
  }
}

export async function deleteBooking(reference: string): Promise<void> {
  const all = await getBookings();
  const remaining = all.filter((b) => b.reference !== reference).reverse();
  await ensureDir(DATA_DIR);
  const fullPath = path.join(DATA_DIR, "bookings.jsonl");
  const content = remaining.map((r) => JSON.stringify(r)).join("\n") + (remaining.length ? "\n" : "");
  await writeFile(fullPath, content, "utf8");
}
