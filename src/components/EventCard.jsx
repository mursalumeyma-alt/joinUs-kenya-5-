import { Link } from "react-router-dom";
import { CATEGORY_IMAGES } from "../data";
import { useEventsStore } from "../store/useEventsStore";
import { useConvexAuth } from "convex/react";

export function formatEventDate(ms) {
  return (
    new Intl.DateTimeFormat("en-KE", {
      weekday: "short",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      timeZone: "Africa/Nairobi",
    }).format(ms) + " EAT"
  );
}

export default function EventCard({ event }) {
  const { isAuthenticated } = useConvexAuth();

  console.log("EVENT ID:", event._id, event.id, event.title);

  const key = event._id ?? event.id;

  // keep the rest of your existing EventCard code here

  const image = CATEGORY_IMAGES[event.category];

  // rest of your component...
const toggleEvent = useEventsStore((state) => state.toggleEvent);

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
  <Link
    to={`/events/${key}`}
    className="card"
    key={key}
  >
    {content}
<button
  type="button"
  className="highlight-btn"
  onClick={(e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      alert("Please sign in to highlight an event.");
      return;
    }

    toggleEvent(key);
  }}
>
  {event.highlighted ? "★ Highlighted" : "☆ Highlight"}
</button>
  </Link>
);
}