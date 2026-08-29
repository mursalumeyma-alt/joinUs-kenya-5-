import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useQuery, useMutation } from "convex/react";
import { useAuthActions, useAuthToken } from "@convex-dev/auth/react";
import { api } from "../../convex/_generated/api";
import { useAuthStore } from "../store/useAuthStore";

export default function AuthControls() {
  const { signOut } = useAuthActions();
  const me = useQuery(api.profiles.me);

  // Bridge: useAuthStore has no idea Convex Auth exists (by design — see
  // useAuthStore.js). This is the one place that reads the real Convex
  // token and mirrors it into the store, so the rest of the app can read
  // auth state via Zustand selectors instead of Convex hooks if it wants to.
  const convexToken = useAuthToken();
  const login = useAuthStore((s) => s.login);
  const logout = useAuthStore((s) => s.logout);

  useEffect(() => {
    if (convexToken) {
      login(convexToken);
    } else {
      logout();
    }
  }, [convexToken, login, logout]);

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
  const completeProfile = useMutation(api.profiles.completeProfile);
  const [error, setError] = useState(null);
  const [pending, setPending] = useState(false);

  async function submit(flow, formData) {
    setError(null);
    setPending(true);
        try {
      const email = formData.get("email");
      await signIn("password", { email, password: formData.get("password"), flow });
      if (flow === "signUp") {
        // Bug fix: this mutation existed but nothing was calling it, so
        // every account had a blank profile (nav fell back to showing
        // the raw email). Derive a starter display name from the email.
        await completeProfile({ displayName: String(email).split("@")[0] });
      }
    } catch (err) {
  console.error("AUTH ERROR:", err);

  setError(flow === "signUp"
    ? "Couldn't create that account — try a different email or a longer password."
    : "Email or password didn't match — try again.");
} finally {
  setPending(false);
}
  }
 return { submit, error, pending };
}