export interface User {
  id: number;
  number: number;
  firstName: string;
  lastName: string;
  userType: "driver" | "motorman";
}