import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import * as eventService from "../api/event-service";
import { getErrorMessage } from "../api/client";
import type { CampusEvent, Category, EventFormData, EventPayload } from "../types/campus-event";
import { inputDateToApiDate } from "../utils/format-date";

interface EventsContextValue {
  events: CampusEvent[];
  loading: boolean;
  error: string;
  addEvent: (data: EventFormData) => Promise<CampusEvent>;
  updateEvent: (id: string, data: EventFormData) => Promise<CampusEvent>;
  deleteEvent: (id: string) => Promise<void>;
}

const EventsContext = createContext<EventsContextValue | null>(null);

function toPayload(data: EventFormData): EventPayload {
  return {
    title: data.title.trim(),
    category: data.category as Category,
    capacity: Number(data.capacity),
    date: inputDateToApiDate(data.date),
    time: data.time,
    location: data.location.trim(),
    description: data.description.trim(),
  };
}

export function EventsProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");

    eventService
      .getEvents()
      .then((data) => { if (active) setEvents(data); })
      .catch((err) => { if (active) setError(getErrorMessage(err)); })
      .finally(() => { if (active) setLoading(false); });

    return () => { active = false; };
  }, []);

  async function addEvent(data: EventFormData): Promise<CampusEvent> {
    const created = await eventService.createEvent(toPayload(data));
    setEvents((current) => [...current, created]);
    return created;
  }

  async function updateEvent(id: string, data: EventFormData): Promise<CampusEvent> {
    const updated = await eventService.updateEvent(id, toPayload(data));
    setEvents((current) => current.map((event) => (event._id === id ? updated : event)));
    return updated;
  }

  async function deleteEvent(id: string): Promise<void> {
    await eventService.deleteEvent(id);
    setEvents((current) => current.filter((event) => event._id !== id));
  }

  return (
    <EventsContext.Provider value={{ events, loading, error, addEvent, updateEvent, deleteEvent }}>
      {children}
    </EventsContext.Provider>
  );
}

export function useEvents() {
  const value = useContext(EventsContext);
  if (value === null) throw new Error("EventsProvider bulunamadı.");
  return value;
}