export type Category = "Seminer" | "Atölye" | "Söyleşi" | "Yarışma";

export interface CampusEvent {
  _id: string;
  title: string;
  category: Category;
  capacity: number;
  date: string;
  time: string;
  location: string;
  description: string;
  owner: string;
  image?: string;
}

export type EventFormData = Omit<CampusEvent, "_id" | "owner" | "capacity" | "category"> & {
  capacity: string;
  category: Category | "";
};

export interface EventPayload {
  title: string;
  category: Category;
  capacity: number;
  date: string;
  time: string;
  location: string;
  description: string;
}

export type EventFormErrors = Partial<Record<keyof EventFormData, string>>;