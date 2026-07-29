import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthControls from "./AuthControls";

export default function Header() {
  const navigate = useNavigate();
  const [q, setQ] = useState("");

  function onSearch(e) {
    e.preventDefault();
    navigate(q.trim() ? `/search?q=${encodeURIComponent(q.trim())}` : "/search");
  }

  return (
    <header className="site">
      <nav className="nav">
        <Link to="/" className="logo"><span className="dot"></span>&nbsp;&nbsp;&nbsp;Join<span className="u">Us</span> Kenya</Link>
        <form className="search-bar" onSubmit={onSearch}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>
          <input type="text" placeholder="Search events, groups, topics" value={q} onChange={(e) => setQ(e.target.value)} />
        </form>
        <Link to="/search" className="loc-pill" style={{ cursor: "pointer" }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 21s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12Z" /><circle cx="12" cy="9" r="2.5" /></svg>
          Nairobi, KE
        </Link>
        <Link to="/create" className="btn btn-ghost" style={{ marginLeft: "auto" }}>+ Create event</Link>
        <AuthControls />
      </nav>
    </header>
  );
}
