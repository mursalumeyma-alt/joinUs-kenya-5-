import { internalMutation } from "./_generated/server";

const DAY = 24 * 60 * 60 * 1000;

// Run once from the Convex dashboard's Functions tab, or:
//   npx convex run seed:seedDemoData
export const seedDemoData = internalMutation({
  args: {},
  handler: async (ctx) => {
    const already = await ctx.db.query("events").first();
    if (already) return "Already seeded — skipping";

    const now = Date.now();
    const events = [
      { title: "Sunrise Run Club: Karura Forest Trail", category: "Outdoors", colorToken: "c7", city: "Nairobi", isOnline: false, startsAt: now + 4 * DAY, organizerName: "Nairobi Road Runners" },
      { title: "Silicon Savannah Demo Night", category: "Technology", colorToken: "c1", city: "Nairobi", isOnline: false, startsAt: now + 9 * DAY, organizerName: "Nairobi Devs" },
      { title: "Nyama Choma & Networking", category: "Food & Drink", colorToken: "c8", city: "Nairobi", isOnline: false, startsAt: now + 10 * DAY, organizerName: "Eastlands Social Club" },
      { title: "Swahili Poetry & Spoken Word Circle", category: "Culture", colorToken: "c3", city: "Nairobi", isOnline: false, startsAt: now + 5 * DAY, organizerName: "Maridadi Wordsmiths" },
      { title: "Ngong Hills Sunset Hike", category: "Outdoors", colorToken: "c2", city: "Nairobi", isOnline: false, startsAt: now + 11 * DAY, organizerName: "Nairobi Trail Society" },
      { title: "Startup Founders Coffee Chat", category: "Careers", colorToken: "c5", city: "Nairobi", isOnline: false, startsAt: now + 8 * DAY, organizerName: "Founders Kiswahili" },
      { title: "Maasai Market Art Walk & Sketch", category: "Arts", colorToken: "c4", city: "Nairobi", isOnline: false, startsAt: now + 12 * DAY, organizerName: "Nairobi Sketchers" },
      { title: "Family Fun Day at Uhuru Park", category: "Family", colorToken: "c6", city: "Nairobi", isOnline: false, startsAt: now + 4 * DAY, organizerName: "JoinUs Families Nairobi" },
      { title: "Intro to Product Management — Live AMA", category: "Careers", colorToken: "c1", city: "Nairobi", isOnline: true, startsAt: now + 1 * DAY, organizerName: "Kenya PM Circle" },
      { title: "Kenya Remote Workers Meetup", category: "Technology", colorToken: "c2", city: "Nairobi", isOnline: true, startsAt: now + 2 * DAY, organizerName: "Remote Watu Kenya" },
      { title: "Building in Public: Nairobi Tech Founders", category: "Technology", colorToken: "c3", city: "Nairobi", isOnline: true, startsAt: now + 3 * DAY, organizerName: "Founders Kiswahili" },
      { title: "Personal Finance for Freelancers", category: "Careers", colorToken: "c4", city: "Nairobi", isOnline: true, startsAt: now + 4 * DAY, organizerName: "Pesa Smart Kenya" },
    ];

    for (const e of events) await ctx.db.insert("events", e);
    return `Seeded ${events.length} events`;
  },
});
