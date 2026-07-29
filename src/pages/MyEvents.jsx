import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import EventCard from "../components/EventCard";
import { EventCardSkeletonGrid } from "../components/EventCardSkeleton";
import EmptyState from "../components/EmptyState";

export default function MyEvents() {
  const events = useQuery(api.events.listMine);

  return (
    <section className="section">
      <div className="wrap">
        <div className="section-head" style={{ flexDirection: "column", alignItems: "flex-start" }}>
          <p className="eyebrow" style={{ marginBottom: 8 }}>Your account</p>
          <h2>My Events</h2>
        </div>

        {events === undefined ? (
          <EventCardSkeletonGrid />
        ) : events === null ? (
          <EmptyState
            icon="🔐"
            title="Log in to see your events"
            message="Events you create will show up here once you're signed in."
            actionLabel="Log in or sign up"
            actionHref="/login"
          />
        ) : events.length === 0 ? (
          <EmptyState
            icon="🪹"
            title="No events yet"
            message="Anything you create shows up here. Start with something small — even five people at a coffee shop counts."
            actionLabel="Create your first event"
            actionHref="/create"
          />
        ) : (
          <div className="grid cols-4">
            {events.map((e) => <EventCard event={e} key={e._id} />)}
          </div>
        )}
      </div>
    </section>
  );
}
