import type { CampusEvent, Category } from "../types/campus-event";

export function searchEvents(events: CampusEvent[], query: string): CampusEvent[] {
  const q = query.trim().toLocaleLowerCase("tr");
  if (!q) return events;
  return events.filter(
    (event) =>
      event.title.toLocaleLowerCase("tr").includes(q) ||
      event.description.toLocaleLowerCase("tr").includes(q)
  );
}

export function filterByCategory(events: CampusEvent[], category: Category | ""): CampusEvent[] {
  if (!category) return events;
  return events.filter((event) => event.category === category);
}

export function findEventById(events: CampusEvent[], id: string): CampusEvent | undefined {
  return events.find((event) => event._id === id);
}