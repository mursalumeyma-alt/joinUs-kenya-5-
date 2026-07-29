export const CATEGORY_ICON_PATHS = {
  tech: '<path d="M9 3v2M15 3v2M9 19v2M15 19v2M3 9h2M3 15h2M19 9h2M19 15h2"/><rect x="6" y="6" width="12" height="12" rx="2"/>',
  career: '<path d="M20 7h-4V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2Z"/><path d="M2 13h20"/>',
  culture: '<path d="M4 10a8 8 0 0 1 16 0v6a2 2 0 0 1-2 2h-1v-6M6 18H5a2 2 0 0 1-2-2v-6"/>',
  food: '<path d="M4 3v7a3 3 0 0 0 3 3v8M4 3v10M8 3v10M12 3v18M17 3c-2 1-2 4-2 6s2 3 2 3v9"/>',
  sport: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>',
  family: '<circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M2 21v-1a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v1M15 21v-.5a4 4 0 0 1 4-4h0a4 4 0 0 1 4 4V21"/>',
  arts: '<circle cx="12" cy="12" r="9"/><circle cx="9" cy="10" r="1.2" fill="currentColor"/><circle cx="13" cy="8.5" r="1.2" fill="currentColor"/><circle cx="16" cy="12" r="1.2" fill="currentColor"/><path d="M12 21a9 9 0 0 1 0-18c1 0 2 .5 2 1.8 0 .8-.6 1-1.3 1.4-.7.4-1.2.9-1.2 1.8 0 1.2 1 1.5 2.3 1.5H16a5 5 0 0 1 5 5c0 3.9-4 6.5-9 6.5Z"/>',
  outdoors: '<path d="m8 21 4-14 4 14M2 21h20M11 12 8 6l-3 6"/>',
  wellness: '<path d="M12 3c-4 1-6 5-4 9 1.4 2.8 4 4.5 4 9 0-4.5 2.6-6.2 4-9 2-4-0-8-4-9Z"/>',
};

export const EVENT_ICON_PATH =
  '<path d="M8 2v4M16 2v4M3 10h18M5 6h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z"/>';

export const CATEGORIES = [
  { key: "tech", name: "Technology", desc: "Dev meetups, demo days", c: "c1" },
  { key: "career", name: "Careers", desc: "Networking, mentorship", c: "c5" },
  { key: "culture", name: "Culture", desc: "Language, heritage", c: "c3" },
  { key: "food", name: "Food & Drink", desc: "Tastings, pop-ups", c: "c8" },
  { key: "sport", name: "Sports & Fitness", desc: "Runs, leagues, gyms", c: "c2" },
  { key: "family", name: "Family", desc: "Kid-friendly outings", c: "c6" },
  { key: "arts", name: "Arts", desc: "Music, craft, design", c: "c4" },
  { key: "outdoors", name: "Outdoors", desc: "Hikes, camping, water", c: "c7" },
  { key: "wellness", name: "Wellness", desc: "Yoga, mind, recovery", c: "c1" },
];

// Original SVG illustrations, one per category (public/images/categories/*.svg).
// EventCard looks events up by event.category (a display name like "Technology"),
// so this maps that display name to the matching local file.
export const CATEGORY_IMAGES = Object.fromEntries(
  CATEGORIES.map((c) => [c.name, `/images/categories/${c.key}.svg`])
);

// Static for now — becomes a `groups` count query once the groups table exists.
export const CITIES = [
  { name: "Nairobi", sub: "340 groups", c: "c3", img: "/images/towns/nairobi.svg" },
  { name: "Mombasa", sub: "118 groups", c: "c5", img: "/images/towns/mombasa.svg" },
  { name: "Kisumu", sub: "86 groups", c: "c2", img: "/images/towns/kisumu.svg" },
  { name: "Nakuru", sub: "64 groups", c: "c6", img: "/images/towns/nakuru.svg" },
  { name: "Eldoret", sub: "51 groups", c: "c7", img: "/images/towns/eldoret.svg" },
  { name: "Thika", sub: "33 groups", c: "c8", img: "/images/towns/thika.svg" },
  { name: "Naivasha", sub: "29 groups", c: "c4", img: "/images/towns/naivasha.svg" },
];

export const STORIES = [
  {
    c: "c1",
    img: "/images/stories/running-crew.svg",
    title: "From strangers to a running crew",
    quote: "We met at a 6am Karura Forest run. Six months later we've got a WhatsApp group and a Saturday standing order.",
    by: "— Amina, Nairobi",
  },
  {
    c: "c2",
    img: "/images/stories/coding-team.svg",
    title: "A coding group that became a co-founding team",
    quote: "I joined Silicon Savannah Devs to learn React. I left with two co-founders and a product.",
    by: "— Brian, Kisumu",
  },
  {
    c: "c6",
    img: "/images/stories/coastal-coffee.svg",
    title: "New in Mombasa, not for long",
    quote: "I moved for work and knew no one. Three coffee cupping meetups later, I had a whole crew.",
    by: "— Faith, Mombasa",
  },
];
