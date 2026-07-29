import { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "convex/react";
import { useAuthActions } from "@convex-dev/auth/react";
import { api } from "../../convex/_generated/api";

export default function AuthControls() {
  const { signOut } = useAuthActions();
  const me = useQuery(api.profiles.me);

  if (me === undefined) return <div className="nav-actions" style={{ width: 140 }}></div>;

  if (me) {
    return (
      <div className="nav-actions">
        <Link to="/my-events" className="btn btn-ghost">My Events</Link>
        <span style={{ fontSize: 14, fontWeight: 600 }}>
          {me.profile?.displayName ?? me.user?.email}
        </span>
        <button className="btn btn-ghost" onClick={() => void signOut()}>Log out</button>
      </div>
    );
  }

  return (
    <div className="nav-actions">
      <Link to="/login" className="btn btn-ghost">Log in</Link>
      <Link to="/login?mode=signUp" className="btn btn-primary">Sign up</Link>
    </div>
  );
}

// Shared by AuthPage — same submit handler either page needs.
export function useAuthForm() {
  const { signIn } = useAuthActions();
  const [error, setError] = useState(null);
  const [pending, setPending] = useState(false);

  async function submit(flow, formData) {
    setError(null);
    setPending(true);
    try {
      await signIn("password", {
        email: formData.get("email"),
        password: formData.get("password"),
        flow,
      });
    } catch (err) {
      setError(flow === "signUp"
        ? "Couldn't create that account — try a different email or a longer password."
        : "Email or password didn't match — try again.");
    } finally {
      setPending(false);
    }
  }

  return { submit, error, pending };
}
