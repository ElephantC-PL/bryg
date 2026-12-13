import { config } from "../../config";

class ApiClient {

  getBaseUrl(): string {
    return this.baseUrl;
  }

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

async post<T>(endpoint: string, body: unknown): Promise<T> {
  const response = await fetch(`${this.baseUrl}${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(body)
  });

  if (!response.ok) {
    throw new Error(
      `API error: ${response.status} ${response.statusText}`
    );
  }

  return response.json() as Promise<T>;
}
}



export const api = new ApiClient();