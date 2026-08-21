import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useEventsStore } from "../store/useEventsStore";
import { CATEGORIES, CITIES } from "../data";
import EventCard from "../components/EventCard";
import { EventCardSkeletonGrid } from "../components/EventCardSkeleton";
import EmptyState from "../components/EmptyState";

export default function SearchResults() {
  const [params, setParams] = useSearchParams();
  const q = params.get("q") ?? "";
  const category = params.get("category") ?? "";
  const city = params.get("city") ?? "";

  // Simulated fetch delay so the skeleton state has somewhere to show up —
  // swap this for a real `useQuery(api.events.search, ...)` later.
 const results = useEventsStore((state) => state.events);
const status = useEventsStore((state) => state.status);
const searchEvents = useEventsStore((state) => state.searchEvents);

const loading = status === "loading";


function updateParam(key, value) {
  const next = new URLSearchParams(params);

  if (value) {
    next.set(key, value);
  } else {
    next.delete(key);
  }

  setParams(next);
}
useEffect(() => {
  searchEvents({ q, category, city });
}, [q, category, city, searchEvents]);
  return (
    <section className="section" style={{ paddingTop: 40 }}>
      <div className="wrap">
        <div className="section-head" style={{ flexDirection: "column", alignItems: "flex-start" }}>
          <p className="eyebrow" style={{ marginBottom: 8 }}>
           {results === undefined
  ? "Searching…"
  : `${results.length} event${results.length === 1 ? "" : "s"} found`}</p>
          <h2>{q ? `Results for "${q}"` : "All events"}</h2>
        </div>

        <div className="search-layout">
          <aside className="search-filters">
            <div className="filter-group">
              <label htmlFor="q">Keyword</label>
              <input id="q" type="text" value={q} placeholder="Search title or category"
                onChange={(e) => updateParam("q", e.target.value)} />
            </div>
            <div className="filter-group">
              <label htmlFor="category">Category</label>
              <select id="category" value={category} onChange={(e) => updateParam("category", e.target.value)}>
                <option value="">All categories</option>
                {CATEGORIES.map((c) => <option key={c.key} value={c.name}>{c.name}</option>)}
              </select>
            </div>
            <div className="filter-group">
              <label htmlFor="city">Town</label>
              <select id="city" value={city} onChange={(e) => updateParam("city", e.target.value)}>
                <option value="">All towns</option>
                {CITIES.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}
              </select>
            </div>
            {(q || category || city) && (
              <button className="btn btn-ghost" style={{ width: "100%" }} onClick={() => setParams({})}>Clear filters</button>
            )}
          </aside>

          <div className="search-results">
            {loading ? (
              <EventCardSkeletonGrid count={6} />
            ) : results.length === 0 ? (
              <EmptyState
                icon="🔎"
                title="No events match that search"
                message="Try clearing a filter, or check back — new events go up every week."
                actionLabel="Clear filters"
                onAction={() => setParams({})}
              />
            ) : (
              <div className="grid cols-4">
               {results.map((e) => (
  <EventCard event={e} key={e._id} />
))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
