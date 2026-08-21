import { create } from "zustand";
import { ConvexHttpClient } from "convex/browser";
import { api } from "../../convex/_generated/api";

const convex = new ConvexHttpClient(import.meta.env.VITE_CONVEX_URL);

export const useEventsStore = create((set) => ({
  events: [],
  status: "idle",

  loadEvents: async (city) => {
    set({ status: "loading" });

    try {
      const events = await convex.query(api.events.listByCity, {
        city,
      });

      set({
        events,
        status: "success",
      });
    } catch (error) {
      console.error("Failed to load events:", error);

      set({
        status: "error",
      });
    }
  },
searchEvents: async ({ q, category, city }) => {
  set({ status: "loading" });

  try {
    const events = await convex.query(api.events.search, {
      q: q || undefined,
      category: category || undefined,
      city: city || undefined,
    });

    set({
      events,
      status: "success",
    });
  } catch (error) {
    console.error("Failed to search events:", error);

    set({
      status: "error",
    });
  }
},
  toggleEvent: async (eventId) => {
  try {
    const highlighted = await convex.mutation(
      api.events.toggleHighlight,
      {
        eventId,
      }
    );

    set((state) => ({
      events: state.events.map((event) =>
        event._id === eventId
          ? { ...event, highlighted }
          : event
      ),
    }));
  } catch (error) {
    console.error("Failed to toggle highlight:", error);
  }
},
}));