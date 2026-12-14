import { api } from "./client";
import type { Brigade } from "../../types/brigade";

export const brigadesApi = {
  getAll(): Promise<Brigade[]> {
    return api.get<Brigade[]>("/brigades");
  }
};