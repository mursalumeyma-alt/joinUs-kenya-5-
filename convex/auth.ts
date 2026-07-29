import { convexAuth } from "@convex-dev/auth/server";
import { Password } from "@convex-dev/auth/providers/Password";

// Email + password is the right default for this audience: no email-sending
// service to configure, works offline-first, and matches what "Log in" /
// "Sign up" already imply in the nav. Swap/add providers later (Google,
// OTP) without touching schema.ts or the events functions below.
export const { auth, signIn, signOut, store, isAuthenticated } = convexAuth({
  providers: [Password],
});
