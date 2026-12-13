import { api } from "./client";
import type { ScheduleResponse } from "../../types/schedule";

export const schedulesApi = {
  getByUserAndMonth(
    userNumber: number,
    month: number,
    year: number
  ): Promise<ScheduleResponse> {
    return api.get<ScheduleResponse>(
      `/users/${userNumber}/schedule?month=${month}&year=${year}`
    );
  }
};