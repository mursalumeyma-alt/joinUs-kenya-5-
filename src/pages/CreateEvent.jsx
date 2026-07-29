import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { CATEGORIES, CITIES } from "../data";

const categoryToColor = Object.fromEntries(CATEGORIES.map((c) => [c.name, c.c]));

export default function CreateEvent() {
  const me = useQuery(api.profiles.me);
  const createEvent = useMutation(api.events.create);
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  if (me === undefined) return null;

  if (!me) {
    return (
      <section className="section">
        <div className="wrap" style={{ maxWidth: 480, textAlign: "center" }}>
          <p className="eyebrow" style={{ marginBottom: 8 }}>Sign in required</p>
          <h2 style={{ marginBottom: 16 }}>Log in to create an event</h2>
          <p style={{ color: "var(--ink-soft)", marginBottom: 24 }}>Every event needs an organizer attached to a real account.</p>
          <a href="/login" className="btn btn-primary">Log in or sign up</a>
        </div>
      </section>
    );
  }

  async function onSubmit(e) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    const form = new FormData(e.target);
    const category = form.get("category");
    const dateValue = form.get("date");
    const timeValue = form.get("time");
    const startsAt = new Date(`${dateValue}T${timeValue || "18:00"}:00+03:00`).getTime();

    if (Number.isNaN(startsAt)) {
      setError("Pick a valid date and time.");
      setSubmitting(false);
      return;
    }

    try {
      const id = await createEvent({
        title: form.get("title"),
        category,
        colorToken: categoryToColor[category] ?? "c1",
        city: form.get("isOnline") === "on" ? "Nairobi" : form.get("city"),
        isOnline: form.get("isOnline") === "on",
        startsAt,
      });
      navigate("/my-events", { state: { createdId: id } });
    } catch (err) {
      setError("Couldn't create the event — try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="section">
      <div className="wrap" style={{ maxWidth: 640 }}>
        <p className="eyebrow" style={{ marginBottom: 8 }}>Start something</p>
        <h2 style={{ marginBottom: 28 }}>Create an event</h2>

        <form onSubmit={onSubmit} className="create-event-form">
          <div className="filter-group">
            <label htmlFor="title">Event title</label>
            <input id="title" name="title" type="text" required placeholder="e.g. Sunset Hike at Ngong Hills" />
          </div>

          <div className="form-row">
            <div className="filter-group">
              <label htmlFor="category">Category</label>
              <select id="category" name="category" required defaultValue="">
                <option value="" disabled>Choose a category</option>
                {CATEGORIES.map((c) => <option key={c.key} value={c.name}>{c.name}</option>)}
              </select>
            </div>
            <div className="filter-group">
              <label htmlFor="city">Town</label>
              <select id="city" name="city" required defaultValue="Nairobi">
                {CITIES.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="filter-group">
              <label htmlFor="date">Date</label>
              <input id="date" name="date" type="date" required />
            </div>
            <div className="filter-group">
              <label htmlFor="time">Time</label>
              <input id="time" name="time" type="time" defaultValue="18:00" />
            </div>
          </div>

          <label className="checkbox-row">
            <input type="checkbox" name="isOnline" />
            This event is online
          </label>

          {error && <p style={{ color: "var(--rust-deep)", fontSize: 13.5 }}>{error}</p>}

          <button className="btn btn-primary" type="submit" disabled={submitting} style={{ marginTop: 8 }}>
            {submitting ? "Creating…" : "Create event"}
          </button>
          <p style={{ fontSize: 12.5, color: "var(--ink-soft)", marginTop: 10 }}>
            This writes directly to the database — check My Events after submitting.
          </p>
        </form>
      </div>
    </section>
  );
}
