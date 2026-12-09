import apiClient from "./client";
import type { CampusEvent, EventPayload } from "../types/campus-event";

export interface EventQueryParams {
  search?: string;
  category?: string;
}

export async function getEvents(params?: EventQueryParams): Promise<CampusEvent[]> {
  const query: Record<string, string> = {};
  if (params?.search?.trim()) query.search = params.search.trim();
  if (params?.category?.trim()) query.category = params.category.trim();
  const response = await apiClient.get<CampusEvent[]>("/events", { params: query });
  return response.data;
}

export async function getUpcomingEvents(): Promise<CampusEvent[]> {
  const response = await apiClient.get<CampusEvent[]>("/events/upcoming");
  return response.data;
}

export async function getEventById(id: string): Promise<CampusEvent> {
  const response = await apiClient.get<CampusEvent>(`/events/${id}`);
  return response.data;
}

export async function createEvent(data: EventPayload): Promise<CampusEvent> {
  const response = await apiClient.post<CampusEvent>("/events", data);
  return response.data;
}

export async function updateEvent(id: string, data: Partial<EventPayload>): Promise<CampusEvent> {
  const response = await apiClient.patch<CampusEvent>(`/events/${id}`, data);
  return response.data;
}

export async function deleteEvent(id: string): Promise<void> {
  await apiClient.delete(`/events/${id}`);
}