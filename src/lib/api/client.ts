import { config } from "../../config";

class ApiClient {

  private baseUrl = config.apiUrl;

  async get<T>(endpoint: string): Promise<T> {

    const response = await fetch(
      `${this.baseUrl}${endpoint}`
    );

    if (!response.ok) {
      throw new Error(
        `API error: ${response.status} ${response.statusText}`
      );
    }

    return response.json() as Promise<T>;
  }

}

export const api = new ApiClient();