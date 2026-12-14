export interface BrigadeNumber {
  id: number;
  number: number;
}

export interface Brigade {
  id: number;
  name: string;
  normal: BrigadeNumber[];
  school_break: BrigadeNumber[];
  weekend: BrigadeNumber[];
  holiday: BrigadeNumber[];
  special: BrigadeNumber[];
}