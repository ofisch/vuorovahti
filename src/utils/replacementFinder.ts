import type { Employee, Shift } from "../types";

export function findReplacementCandidates(
  absentShift: Shift,
  employees: Employee[],
  allShifts: Shift[],
): Employee[] {
  return employees.filter((employee) => {
    // Poissaolevaa työntekijää ei ehdoteta sijaiseksi.
    if (employee.id === absentShift.employeeId) {
      return false;
    }

    // Tarkistetaan, ettei työntekijällä ole päällekkäistä vuoroa.
    const hasOverlappingShift = allShifts.some((shift) => {
      if (shift.employeeId !== employee.id) {
        return false;
      }

      if (shift.status !== "assigned") {
        return false;
      }

      return (
        absentShift.startTime < shift.endTime &&
        absentShift.endTime > shift.startTime
      );
    });

    return !hasOverlappingShift;
  });
}
