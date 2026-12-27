"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Calendar, MapPin, Search, Users } from "lucide-react";
import { ROUTES } from "@/data/tours";

export function HeroSearchBar() {
  const router = useRouter();
  const [route, setRoute] = useState<string>(ROUTES[0].title);
  const [arrivalDate, setArrivalDate] = useState<string>("");
  const [guests, setGuests] = useState<string>("2");

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();
    params.set("route", route);
    if (arrivalDate) params.set("date", arrivalDate);
    params.set("guests", guests);
    router.push(`/book?${params.toString()}`);
  }

  return (
    <div className="search-bar-band">
      <div className="container">
        <form className="search-card" onSubmit={handleSearch}>
          <p className="search-card-title">
            Plan your Sri Lanka tour in <span className="search-card-accent">three clicks</span>
          </p>

          <div className="search-fields">
            <div className="search-field">
              <MapPin size={20} className="search-field-icon" aria-hidden="true" />
              <div className="search-field-inner">
                <label htmlFor="hero-route">Destination or route</label>
                <select
                  id="hero-route"
                  value={route}
                  onChange={(e) => setRoute(e.target.value)}
                >
                  {ROUTES.map((item) => (
                    <option key={item.id} value={item.title}>
                      {item.title} ({item.duration})
                    </option>
                  ))}
                  <option value="Custom Sri Lanka itinerary">Custom Sri Lanka itinerary</option>
                </select>
              </div>
            </div>

            <div className="search-field">
              <Calendar size={20} className="search-field-icon" aria-hidden="true" />
              <div className="search-field-inner">
                <label htmlFor="hero-date">Start date</label>
                <input
                  id="hero-date"
                  type="date"
                  value={arrivalDate}
                  onChange={(e) => setArrivalDate(e.target.value)}
                />
              </div>
            </div>

            <div className="search-field">
              <Users size={20} className="search-field-icon" aria-hidden="true" />
              <div className="search-field-inner">
                <label htmlFor="hero-guests">Travellers</label>
                <select
                  id="hero-guests"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                >
                  <option value="1">1 traveller</option>
                  <option value="2">2 travellers</option>
                  <option value="3">3 travellers</option>
                  <option value="4">4 travellers</option>
                  <option value="5 to 8">5 to 8 travellers</option>
                  <option value="9+">9 or more travellers</option>
                </select>
              </div>
            </div>

            <button type="submit" className="btn btn--primary">
              <Search size={18} aria-hidden="true" />
              <span>Check dates</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
