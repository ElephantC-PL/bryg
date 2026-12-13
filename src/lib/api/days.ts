import { api } from "./client";
import type { CalendarDay } from "../../types/calendar";

export const daysApi = {

  getByMonth(user: number, month: number, year: number): Promise<CalendarDay[]> {
    return api.get<CalendarDay[]>(
      `/users/${user}/schedule?month=${month}&year=${year}`
    );
  }

};