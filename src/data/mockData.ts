import type { Employee, Shift, Activity } from "../types";

export const employees: Employee[] = [
  {
    id: 1,
    name: "Anna Virtanen",
    skills: ["Toimistosiivous", "Perussiivous"],
    phone: "040 123 4567",
  },
  {
    id: 2,
    name: "Matti Korhonen",
    skills: ["Perussiivous", "Ikkunanpesu"],
    phone: "040 234 5678",
  },
  {
    id: 3,
    name: "Liisa Nieminen",
    skills: ["Toimistosiivous", "Lattianhoito"],
    phone: "040 345 6789",
  },
  {
    id: 4,
    name: "Pekka Laine",
    skills: ["Perussiivous", "Toimistosiivous"],
    phone: "040 456 7890",
  },
  {
    id: 5,
    name: "Sara Mäkinen",
    skills: ["Ikkunanpesu", "Lattianhoito"],
    phone: "040 567 8901",
  },
];

export const shifts: Shift[] = [
  {
    id: 1,
    employeeId: 1,
    location: "Toimisto A",
    address: "Esimerkkikatu 10",
    startTime: "08:00",
    endTime: "12:00",
    requiredSkills: ["Toimistosiivous"],
    status: "assigned",
  },
  {
    id: 2,
    employeeId: 2,
    location: "Toimisto B",
    address: "Mallikatu 5",
    startTime: "08:00",
    endTime: "14:00",
    requiredSkills: ["Perussiivous"],
    status: "assigned",
  },
  {
    id: 3,
    employeeId: 3,
    location: "Kauppakeskus C",
    address: "Keskuskatu 20",
    startTime: "09:00",
    endTime: "15:00",
    requiredSkills: ["Lattianhoito"],
    status: "assigned",
  },
  {
    id: 4,
    employeeId: 4,
    location: "Toimisto D",
    address: "Toimistotie 3",
    startTime: "12:00",
    endTime: "16:00",
    requiredSkills: ["Toimistosiivous"],
    status: "assigned",
  },
  {
    id: 5,
    employeeId: 5,
    location: "Kauppakeskus E",
    address: "Kauppakuja 8",
    startTime: "08:00",
    endTime: "12:00",
    requiredSkills: ["Ikkunanpesu"],
    status: "assigned",
  },
];

export const activities: Activity[] = [
  {
    id: 1,
    title: "Työvuoro vahvistettu",
    description: "Anna Virtanen – Toimisto A",
    time: "07:45",
    type: "success",
  },
  {
    id: 2,
    title: "Uusi työvuoro lisätty",
    description: "Pekka Laine – Toimisto D",
    time: "07:30",
    type: "info",
  },
  {
    id: 3,
    title: "Työvuoro tarkistettu",
    description: "Matti Korhonen – Toimisto B",
    time: "07:15",
    type: "success",
  },
];
