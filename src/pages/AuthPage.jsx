import { useEffect,useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useAuthForm } from "../components/AuthControls";

export default function AuthPage() {
  const [params] = useSearchParams();

  const mode = params.get("mode") === "signUp"
    ? "signUp"
    : "signIn";
 
  console.log("AUTH MODE:", mode);
console.log("CURRENT URL:", window.location.href);

  const { submit, error, pending } = useAuthForm();
  const me = useQuery(api.profiles.me);
  const navigate = useNavigate();

  useEffect(() => {
    if (me) navigate("/my-events");
  }, [me, navigate]);



  return (
    <section className="section auth-section">
      <div className="wrap" style={{ maxWidth: 420 }}>
        <div className="auth-card">
          <p className="eyebrow" style={{ marginBottom: 8 }}>{mode === "signUp" ? "New here" : "Welcome back"}</p>
          <h2 style={{ marginBottom: 24 }}>{mode === "signUp" ? "Create your account" : "Log in to JoinUs"}</h2>

          <form
            style={{ display: "flex", flexDirection: "column", gap: 14 }}
            onSubmit={(e) => { e.preventDefault(); submit(mode, new FormData(e.target)); }}
          >
            <div className="filter-group">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" required placeholder="you@example.com" />
            </div>
            <div className="filter-group">
              <label htmlFor="password">Password</label>
              <input id="password" name="password" type="password" required minLength={8} placeholder="At least 8 characters" />
            </div>
            {error && <p style={{ color: "var(--rust-deep)", fontSize: 13.5 }}>{error}</p>}
            <button className="btn btn-primary" type="submit" disabled={pending} style={{ width: "100%", marginTop: 6 }}>
              {pending ? "Please wait…" : mode === "signUp" ? "Create account" : "Log in"}
            </button>
          </form>

          <button
  type="button"
  className="btn btn-ghost"
  style={{ width: "100%", marginTop: 14 }}
  onClick={() =>
    navigate(
      mode === "signUp"
        ? "/login?mode=signIn"
        : "/login?mode=signUp"
    )
  }
>
  {mode === "signUp"
    ? "Already have an account? Log in"
    : "New here? Create an account"}
</button>
        </div>
      </div>
    </section>
  );
}
