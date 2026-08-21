import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Link, useParams } from "react-router-dom";
import { CATEGORY_IMAGES } from "../data";
import { formatEventDate } from "../components/EventCard";
import EmptyState from "../components/EmptyState";

export default function EventDetails() {
  const { id } = useParams();

  const event = useQuery(api.events.getById, {
    id,
  });

  if (event === undefined) {
    return <p>Loading event...</p>;
  }

  if (!event) {
    return (
      <section className="section">
        <div className="wrap">
          <EmptyState
            icon="📄"
            title="Event not found"
            message="This event could not be found."
            actionLabel="Back to search"
            actionHref="/search"
          />
        </div>
      </section>
    );
  }

  // rest of your code...

  return (
    <section className="section event-details">
      <div className="wrap">
        <Link to="/search" className="see-all" style={{ marginBottom: 20, display: "inline-flex" }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ transform: "rotate(180deg)" }}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          Back to search
        </Link>

        <div className="event-details-grid">
          <div>
            <div className={`event-hero-media ${event.isOnline ? "online-media " : ""}${event.colorToken}`}>
              {CATEGORY_IMAGES[event.category] && (
                <img src={CATEGORY_IMAGES[event.category]} alt="" className="card-media-img" loading="lazy" />
              )}
              {event.isOnline
                ? <span className="live-badge"><span className="live-dot"></span>Online</span>
                : <span className="tag">{event.category}</span>}
            </div>

            <h1 style={{ marginTop: 24 }}>{event.title}</h1>
            <p className="card-date" style={{ fontSize: 14, margin: "10px 0 20px" }}>{formatEventDate(event.startsAt)}</p>
            <p style={{ fontSize: 16, lineHeight: 1.7, color: "var(--ink-soft)", maxWidth: 640 }}>{event.description}</p>
          </div>

          <aside className="event-sidebar">
            <div className="event-sidebar-card">
              <button
  type="button"
  className="btn btn-primary"
  style={{ width: "100%", marginBottom: 12 }}
  onClick={() => alert(`You joined "${event.title}"`)}
>
  RSVP — I'm going
</button>
              <a href="#" className="btn btn-ghost" style={{ width: "100%" }}>Interested</a>
              <div className="event-sidebar-row">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 21s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12Z" /><circle cx="12" cy="9" r="2.5" /></svg>
                <span>{event.location}</span>
              </div>
              <div className="event-sidebar-row">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /></svg>
                <span>{event.attendeeCount} going</span>
              </div>
            </div>

            <div className="event-sidebar-card">
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <span className={`avatar-dot ${event.colorToken}`} style={{ width: 32, height: 32 }}></span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{event.organizerName}</div>
                  <div style={{ fontSize: 12, color: "var(--ink-soft)" }}>Organizer</div>
                </div>
              </div>
              <p style={{ fontSize: 13.5, color: "var(--ink-soft)" }}>{event.organizerBio}</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );

}