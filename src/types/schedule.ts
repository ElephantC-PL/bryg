import type { CalendarDay as CalendarDayType } from "./calendar";

export interface ScheduleResponse {
  user: {
    id: number;
    number: number;
    firstName: string;
    lastName: string;
    userType: "driver" | "motorman";
  };

  month: number;
  year: number;
  days: CalendarDayType[];
}

export interface DayOff {
  id: number;
  type: "day_off";
  isModified: boolean;
}

export interface Reserve {
  id: number;
  startTime: string;
  endTime: string;
  shiftType: "a" | "b" | "c" | "n" | null;
  isModified: boolean;
}

export interface Task {
  id: number;
  startTime: string;
  endTime: string;
  shiftType: "a" | "b" | "c" | "n";
}


export type FuelType = "ON" | "ON Super" | "Electric" | "CNG";

export interface TaskDay {
  taskDayId: number;
  isModified: boolean;
  task: Task;
  changes: TaskChange[];
  brigade: {
    id: number;
    number: number;
    dayType: string;
    schedulePdfUrl: string;
  };
  line: {
    id: number;
    name: string;
    type: string;
    mapPdfUrl: string;
  };
  vehicle: {
    id: number;
    number: number;
    model: string | null;
    fuelType: FuelType;
    separateHeatingTank: boolean | null;
  };
}

export interface TaskChange {
  change: {
    id: number;
    type: "a/b" | "b/c";
    stopVariant: {
      id: number;
      name: string;
    };
    stop: {
      id: number;
      name: string;
    };
  };
  driver: {
    number: number;
    firstName?: string | null;
    lastName?: string | null;
    isModified: boolean;
  };
}