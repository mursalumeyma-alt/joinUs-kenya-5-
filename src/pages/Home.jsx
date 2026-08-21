import { useEffect } from "react";
import { useEventsStore } from "../store/useEventsStore";
import {
  CATEGORIES,
  CATEGORY_ICON_PATHS,
  CITIES,
  STORIES,
} from "../data";
import EventCard from "../components/EventCard";
import { EventCardSkeletonGrid } from "../components/EventCardSkeleton";
import { Link } from "react-router-dom";

const CITY = "Nairobi";

const HERO_MAP_SVG = `
<svg viewBox="0 0 420 440" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="sunGlow" cx="70%" cy="18%" r="45%">
      <stop offset="0%" stop-color="#E8A93A" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="#E8A93A" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect x="0" y="0" width="420" height="440" fill="url(#sunGlow)"/>
  <circle cx="300" cy="80" r="46" fill="#E8A93A" opacity="0.9"/>
  <path d="M120 60 L210 40 L260 75 L300 60 L330 110 L310 150 L340 195 L300 250 L320 300 L270 360 L210 400 L160 380 L120 330 L150 280 L100 230 L130 170 L90 120 Z"
    fill="#2F6B4E" opacity="0.16" stroke="#2F6B4E" stroke-width="1.5" stroke-opacity="0.4"/>
  <path d="M175 300 C 150 260, 190 230, 205 195 S 250 140, 235 105" fill="none" stroke="#C1502E" stroke-width="2" stroke-dasharray="1 9" stroke-linecap="round"/>
  <circle cx="205" cy="195" r="8" fill="#C1502E"/>
  <circle cx="205" cy="195" r="14" fill="none" stroke="#C1502E" stroke-width="1.5" opacity="0.5"/>
  <text x="220" y="192" class="pin-label">Nairobi</text>
  <text x="220" y="205" class="pin-label sub">You are here</text>
  <circle cx="270" cy="360" r="6" fill="#2B2138"/>
  <text x="282" y="364" class="pin-label">Mombasa</text>
  <circle cx="120" cy="330" r="6" fill="#2B2138"/>
  <text x="60" y="334" class="pin-label">Kisumu</text>
  <circle cx="175" cy="300" r="6" fill="#2B2138"/>
  <text x="85" y="304" class="pin-label">Nakuru</text>
  <circle cx="150" cy="280" r="6" fill="#2B2138"/>
  <text x="60" y="270" class="pin-label">Eldoret</text>
  <circle cx="190" cy="255" r="6" fill="#2B2138"/>
  <text x="196" y="250" class="pin-label" text-anchor="start">Naivasha</text>
  <circle cx="235" cy="180" r="6" fill="#2B2138"/>
  <text x="245" y="176" class="pin-label">Thika</text>
</svg>`;
function EventsGrid() {
  const events = useEventsStore((state) => state.events);
  const status = useEventsStore((state) => state.status);

  if (status === "loading") {
    return <EventCardSkeletonGrid />;
  }

  if (status === "error") {
    return <p style={{ color: "var(--ink-soft)" }}>Failed to load events.</p>;
  }

  if (events.length === 0) {
    return (
      <p style={{ color: "var(--ink-soft)" }}>
        No events in {CITY} yet — be the first to start one.
      </p>
    );
  }

  return (
    <div className="grid cols-4">
      {events.map((e) => (
        <EventCard event={e} key={e._id} />
      ))}
    </div>
  );
}
function OnlineGrid() {
  const events = useEventsStore((state) => state.events);
  const status = useEventsStore((state) => state.status);

  if (status === "loading") {
    return <EventCardSkeletonGrid />;
  }

  if (status === "error") {
    return <p style={{ color: "var(--ink-soft)" }}>Failed to load online events.</p>;
  }

  if (events.length === 0) {
    return <p style={{ color: "var(--ink-soft)" }}>Nothing scheduled online right now.</p>;
  }

  return <div className="grid cols-4">{events.map((e) => <EventCard event={e} key={e._id} />)}</div>;
}

export default function Home() { 
  const loadEvents = useEventsStore((state) => state.loadEvents); 
 
  useEffect(() => { 
    loadEvents(CITY); 
  }, [loadEvents]); 


  return (
    
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow" style={{ marginBottom: 16 }}>The people platform for Kenya</p>
            <h1>Find your <em>watu</em>.<br />Turn shared interests<br />into real friendships.</h1>
            <p className="lead">From Karura Forest sunrise runs to Silicon Savannah demo nights — JoinUs Kenya connects you with people who are already doing the thing you want to try.</p>
            <div className="hero-ctas">
<Link to="/login" className="btn btn-primary">
  Join JoinUs — it's free
</Link>
              <a href="#events" className="btn btn-ghost">Browse events near you</a>
            </div>
            <div className="hero-stats">
              <div><strong>1,200+</strong><span>events hosted monthly</span></div>
              <div><strong>7</strong><span>counties and growing</span></div>
              <div><strong>340</strong><span>active local groups</span></div>
            </div>
          </div>
          <div className="map-wrap" dangerouslySetInnerHTML={{ __html: HERO_MAP_SVG }} />
        </div>
      </section>

      <section className="section" id="events">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow" style={{ marginBottom: 8 }}>{CITY}, Kenya</p>
              <h2>Events near you</h2>
            </div>
            <a href="/search" className="see-all">See all events <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
          </div>
          <EventsGrid />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow" style={{ marginBottom: 8 }}>From anywhere</p>
              <h2>Upcoming online events</h2>
            </div>
            <a href="/search" className="see-all">See all online events <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
          </div>
          <OnlineGrid />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="join-banner">
            <div className="jb-deco" style={{ width: 220, height: 220, background: "var(--acacia)", top: -90, left: -70 }}></div>
            <div className="jb-deco" style={{ width: 160, height: 160, background: "var(--rust)", bottom: -70, right: -40 }}></div>
            <p className="eyebrow" style={{ color: "#E8A93A", marginBottom: 14 }}>Membership is free</p>
            <h2>Your people are already meeting up</h2>
            <p>Tell us what you're into — running, coding, cooking, hiking — and we'll show you who's doing it nearby, this week.</p>
            <a href="/login?mode=signUp" className="btn btn-primary">Sign up for free</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head"><h2>Explore top categories</h2></div>
          <div className="cat-grid">
            {CATEGORIES.map((c) => (
              <a href="/search" className="cat-card" key={c.key}>
                <div>
                  <h4>{c.name}</h4>
                  <p>{c.desc}</p>
                </div>
                <div className={`cat-icon ${c.c}`}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.7" dangerouslySetInnerHTML={{ __html: CATEGORY_ICON_PATHS[c.key] }} />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Popular towns on JoinUs</h2>
            <a href="/search" className="see-all">More towns <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
          </div>
          <div className="city-strip">
            {CITIES.map((c) => (
              <a href="/search" className={`city-card ${c.c}`} key={c.name}>
                <img src={c.img} alt="" className="city-card-img" loading="lazy" />
                <span>{c.name}<small>{c.sub}</small></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head" style={{ justifyContent: "center", textAlign: "center", flexDirection: "column", alignItems: "center" }}>
            <h2>How JoinUs works</h2>
          </div>
          <div className="how-grid">
            <svg className="how-connector" viewBox="0 0 800 2" preserveAspectRatio="none"><line x1="0" y1="1" x2="800" y2="1" stroke="var(--line)" strokeWidth="2" strokeDasharray="1 8" /></svg>
            <div className="how-step">
              <div className="how-num"><svg viewBox="0 0 24 24" fill="none" stroke="var(--rust)" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg></div>
              <h4>Discover</h4>
              <p>See what's happening nearby — from tech meetups in Westlands to hikes on the Ngong Hills.</p>
            </div>
            <div className="how-step">
              <div className="how-num"><svg viewBox="0 0 24 24" fill="none" stroke="var(--acacia)" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg></div>
              <h4>Connect</h4>
              <p>Meet people with shared interests, swap contacts, and turn one event into a standing plan.</p>
            </div>
            <div className="how-step">
              <div className="how-num"><svg viewBox="0 0 24 24" fill="none" stroke="var(--marigold)" strokeWidth="2"><path d="M12 2v20M2 12h20" /></svg></div>
              <h4>Start your own</h4>
              <p>Can't find your thing? Start a group, pick a date, and let JoinUs bring the people to you.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head" style={{ flexDirection: "column", alignItems: "flex-start" }}>
            <h2>Friendships are built on JoinUs</h2>
          </div>
          <div className="story-grid">
            {STORIES.map((s) => (
              <div className="story-card" key={s.title}>
                <div className={`story-media ${s.c}`}>
                  <img src={s.img} alt="" className="story-media-img" loading="lazy" />
                </div>
                <h4>{s.title}</h4>
                <p className="story-quote">"{s.quote}"</p>
                <p>{s.by}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );

}