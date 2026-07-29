import { Link } from "react-router-dom";
import { CATEGORY_IMAGES } from "../data";

export function formatEventDate(ms) {
  return (
    new Intl.DateTimeFormat("en-KE", {
      weekday: "short", month: "short", day: "numeric",
      hour: "numeric", minute: "2-digit", timeZone: "Africa/Nairobi",
    }).format(ms) + " EAT"
  );
}

// Accepts either a Convex doc (_id) or a static fixture (id) — see
// src/data/staticEvents.js for why the field names match.
export default function EventCard({ event }) {
  const key = event._id ?? event.id;
  const image = CATEGORY_IMAGES[event.category];
  const content = (
    <>
      <div className={`card-media ${event.isOnline ? "online-media " : ""}${event.colorToken}`}>
        {image && <img src={image} alt="" className="card-media-img" loading="lazy" />}
        {event.isOnline ? (
          <span className="live-badge"><span className="live-dot"></span>Online</span>
        ) : (
          <span className="tag">{event.category}</span>
        )}
      </div>
      <div className="card-body">
        <span className="card-date">{formatEventDate(event.startsAt)}</span>
        <h3 className="card-title">{event.title}</h3>
        <div className="card-meta"><span className={`avatar-dot ${event.colorToken}`}></span>by {event.organizerName}</div>
      </div>
    </>
  );

  // Static fixtures have a detail page to link to; live Convex events
  // (created via the form) don't yet — see EventDetails.jsx for the note
  // shown when someone lands there anyway.
  return (
    <Link to={`/events/${key}`} className="card" key={key}>
      {content}
    </Link>
  );
}
