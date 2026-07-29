import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

const COLOR_TOKENS = ["c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8"];

// Read the current session — nav swaps "Log in / Sign up" for the user's
// name once this returns non-null.
export const me = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return null;
    const user = await ctx.db.get(userId);
    const profile = await ctx.db
      .query("profiles")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .unique();
    return { user, profile };
  },
});

// Runs once, right after signUp, to attach a display name + city.
export const completeProfile = mutation({
  args: { displayName: v.string(), city: v.optional(v.string()) },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Sign in first");
    const already = await ctx.db
      .query("profiles")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .unique();
    if (already) return already._id;
    const colorToken =
      COLOR_TOKENS[Math.floor(Math.random() * COLOR_TOKENS.length)];
    return await ctx.db.insert("profiles", { userId, colorToken, ...args });
  },
});
