import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

// Powers the "Events near you" grid. City comes from the nav location pill.
export const listByCity = query({
  args: { city: v.string() },
  handler: async (ctx, { city }) => {
    const events = await ctx.db
      .query("events")
      .withIndex("by_city", (q) => q.eq("city", city))
      .filter((q) => q.eq(q.field("isOnline"), false))
      .order("asc")
      .collect();
    return events;
  },
});

// Powers the "Upcoming online events" grid — city-independent.
export const listOnline = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("events")
      .withIndex("by_online", (q) => q.eq("isOnline", true))
      .order("asc")
      .collect();
  },
});

// Used by "Start your own" — the how-it-works step 3 CTA.
export const create = mutation({
  args: {
    title: v.string(),
    category: v.string(),
    colorToken: v.string(),
    city: v.string(),
    isOnline: v.boolean(),
    startsAt: v.number(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Sign in to create an event");
    const profile = await ctx.db
      .query("profiles")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .unique();
    return await ctx.db.insert("events", {
      ...args,
      organizerId: userId,
      organizerName: profile?.displayName ?? "JoinUs member",
    });
  },
});

// Powers "My Events" — the only one of the five new pages backed by
// Convex rather than the static fixture file, since it's inherently
// per-user data that only exists once someone is signed in.
export const listMine = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return null; // caller distinguishes "not signed in" from "signed in, zero events"
    return await ctx.db
      .query("events")
      .withIndex("by_organizer", (q) => q.eq("organizerId", userId))
      .order("asc")
      .collect();
  },
});

// Used by a "Going" / "Interested" button on an event card.
export const rsvp = mutation({
  args: {
    eventId: v.id("events"),
    status: v.union(v.literal("going"), v.literal("interested")),
  },
  handler: async (ctx, { eventId, status }) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Sign in to RSVP");
    const existing = await ctx.db
      .query("rsvps")
      .withIndex("by_event_and_user", (q) =>
        q.eq("eventId", eventId).eq("userId", userId)
      )
      .unique();
    if (existing) return await ctx.db.patch(existing._id, { status });
    return await ctx.db.insert("rsvps", { eventId, userId, status });
  },
});
