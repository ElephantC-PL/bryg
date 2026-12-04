import { api } from "./client";
import type { CalendarDay } from "../../types/calendar";

export const daysApi = {

  getByMonth(month: number, year: number): Promise<CalendarDay[]> {
    return api.get<CalendarDay[]>(
      `/days?month=${month}&year=${year}`
    );
  }

};