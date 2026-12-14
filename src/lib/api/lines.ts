import { api } from "./client";
import type { Line } from "../../types/line";

export const linesApi = {
  getAll(): Promise<Line[]> {
    return api.get<Line[]>("/lines");
  }
};