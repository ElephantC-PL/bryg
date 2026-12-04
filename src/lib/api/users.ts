import { api } from "./client";
import type { User } from "../../types/user";

export const usersApi = {

  getByNumber(number: string): Promise<User> {
    return api.get<User>(`/users/${number}`);
  }

};