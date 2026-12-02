import type { Employee, Shift } from "../types";

// Etsii työntekijät, joilla on vaadittava osaaminen ja jotka eivät ole jo toisessa työvuorossa samaan aikaan.
// Poissaolevaa työntekijää ei ehdoteta itselleen sijaiseksi.
export function findReplacementCandidates(
  absentShift: Shift,
  employees: Employee[],
  allShifts: Shift[],
): Employee[] {
  return employees.filter((employee) => {
    // Poissaolevaa työntekijää ei voi ehdottaa sijaiseksi.
    if (employee.id === absentShift.employeeId) {
      return false;
    }

    // Työntekijällä täytyy olla kaikki vuoron vaatimat taidot.
    const hasRequiredSkills = absentShift.requiredSkills.every((skill) =>
      employee.skills.includes(skill),
    );

    if (!hasRequiredSkills) {
      return false;
    }

    // Tarkistetaan, ettei työntekijällä ole päällekkäistä työvuoroa.
    const hasOverlappingShift = allShifts.some((shift) => {
      if (shift.employeeId !== employee.id) {
        return false;
      }

      // Vain voimassa olevat, määritetyt vuorot estävät sijaisuuden.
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
