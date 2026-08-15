import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">

        {/* Footer top */}
        <div className="footer-top">
          <Link to="/" className="logo">
            Join<span style={{ color: "var(--marigold)" }}>Us</span> Kenya
          </Link>

          <div className="footer-cta">
            Start your own group on JoinUs
            <Link to="/create" className="btn btn-primary">
              Get started
            </Link>
          </div>
        </div>

        {/* Footer columns */}
        <div className="footer-cols">

          {/* Your account */}
          <div>
            <h5>Your account</h5>
            <ul>
              <li>
                <Link to="/login?mode=signUp">Sign up</Link>
              </li>
              <li>
                <Link to="/login?mode=signIn">Log in</Link>
              </li>
              <li>
                <Link to="/help">Help</Link>
              </li>
            </ul>
          </div>

          {/* Discover */}
          <div>
            <h5>Discover</h5>
            <ul>
              <li>
                <Link to="/search">Events</Link>
              </li>
              <li>
                <Link to="/groups">Groups</Link>
              </li>
              <li>
                <Link to="/topics">Topics</Link>
              </li>
              <li>
                <Link to="/towns">Towns</Link>
              </li>
            </ul>
          </div>

          {/* JoinUs */}
          <div>
            <h5>JoinUs</h5>
            <ul>
              <li>
                <Link to="/about">About</Link>
              </li>
              <li>
                <Link to="/blog">Blog</Link>
              </li>
              <li>
                <Link to="/careers">Careers</Link>
              </li>
            </ul>
          </div>

          {/* Organizers */}
          <div>
            <h5>Organizers</h5>
            <ul>
              <li>
                <Link to="/create">Start a group</Link>
              </li>
              <li>
                <Link to="/organizer-resources">
                  Organizer resources
                </Link>
              </li>
              <li>
                <Link to="/pricing">Pricing</Link>
              </li>
            </ul>
          </div>

          {/* Follow us */}
          <div>
            <h5>Follow us</h5>

            <div className="social-row">

              <a href="#" aria-label="Instagram">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect
                    x="3"
                    y="3"
                    width="18"
                    height="18"
                    rx="5"
                  />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" />
                </svg>
              </a>

              <a href="#" aria-label="X">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M18.9 2H22l-7.6 8.7L23 22h-6.9l-5.4-6.9L4.3 22H1.2l8.2-9.4L1 2h7l4.9 6.4L18.9 2Z" />
                </svg>
              </a>

              <a href="#" aria-label="TikTok">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M14 3c.3 2 1.7 3.6 4 3.9v2.7c-1.4 0-2.8-.4-4-1.2v6.8a5.6 5.6 0 1 1-4.8-5.5v2.8a2.9 2.9 0 1 0 2.1 2.8V3H14Z" />
                </svg>
              </a>

            </div>
          </div>

        </div>

        {/* Footer bottom */}
        <div className="footer-bottom">
          <span>
            © 2026 JoinUs Kenya. Interface preview — week 3 of 5.
          </span>

          <span>
            Terms · Privacy · Cookie settings
          </span>
        </div>

      </div>
    </footer>
  );
}