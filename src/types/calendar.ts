import type { DayOff, Reserve, TaskDay } from "../types/schedule";

export type DayType =
  | "normal"
  | "school_break"
  | "weekend"
  | "holiday"
  | "special";

export interface CalendarDay {
  id: number;
  day: number;
  dayOfWeek: number;
  dayType: DayType;
  dayOff: DayOff | null;
  reserve: Reserve | null;
  tasks: TaskDay[];
}