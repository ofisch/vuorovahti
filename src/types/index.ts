export type Page = "dashboard" | "shifts" | "absences";

export type ShiftStatus = "assigned" | "absent" | "open";

export interface NavigationItem {
  id: Page;
  label: string;
}

export interface Employee {
  id: number;
  name: string;
  skills: string[];
  phone: string;
}

export interface Shift {
  id: number;
  employeeId: number | null;
  location: string;
  address: string;
  startTime: string;
  endTime: string;
  requiredSkills: string[];
  status: ShiftStatus;
}

export interface Activity {
  id: number;
  title: string;
  description: string;
  time: string;
  type: "success" | "warning" | "info";
}
