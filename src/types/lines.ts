export interface Line {
  id: number;
  name: string;
  type: "tram" | "city_bus" | "suburban_bus" | "night_bus" | "special";
}