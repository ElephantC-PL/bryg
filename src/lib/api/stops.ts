import { api } from "./client";
import type { Stop, StopVariant } from "../../types/stop";

export const stopsApi = {
  getAll(): Promise<Stop[]> {
    return api.get<Stop[]>("/stops/");
  },

  getAllVariants(): Promise<StopVariant[]> {
    return api.get<StopVariant[]>("/stops/variants");
  },

    create(name: string): Promise<Stop> {
         return api.post<Stop>("/stops/", { name });
    },

    createVariant(stopId: number, number: string): Promise<StopVariant> {
        return api.post<StopVariant>("/stops/variants", {
            stopId,
            number
        });
    }
};