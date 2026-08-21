import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

export default defineSchema({
  // Adds Convex Auth's own tables (users, authAccounts, authSessions, etc.)
  ...authTables,

  // Extra profile info the auth table doesn't carry.
  profiles: defineTable({
    userId: v.id("users"),
    displayName: v.string(),
    city: v.optional(v.string()),
    colorToken: v.string(), // reuses the c1..c8 palette classes already in the CSS
  }).index("by_user", ["userId"]),

  // Backs both the "Events near you" and "Upcoming online events" grids.
  events: defineTable({
    title: v.string(),
    category: v.string(),   // "Technology" | "Careers" | ... — matches cat-grid labels
    colorToken: v.string(), // c1..c8 — matches the card gradient classes already in the CSS
    city: v.string(),       // "Nairobi" | "Mombasa" | ... — matches city-strip names
    isOnline: v.boolean(),
    startsAt: v.number(),   // ms epoch — used for sorting and rendering the date badge
    organizerId: v.optional(v.id("users")), // absent for imported/seed groups, present once a real user creates it
    organizerName: v.string(),
  })
  
    .index("by_city", ["city", "startsAt"])
    .index("by_online", ["isOnline", "startsAt"])
    .index("by_organizer", ["organizerId", "startsAt"]),

    rsvps: defineTable({
    eventId: v.id("events"),
    userId: v.id("users"),
    status: v.union(v.literal("going"), v.literal("interested")),
  })
    .index("by_event", ["eventId"])
    .index("by_event_and_user", ["eventId", "userId"]),

  eventHighlights: defineTable({
    eventId: v.id("events"),
    userId: v.id("users"),
  
  })
    .index("by_event_and_user", ["eventId", "userId"]),
});