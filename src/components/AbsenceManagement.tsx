import { useMemo } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  MapPin,
  UserRound,
} from "lucide-react";

import type { Employee, Shift } from "../types";
import { findReplacementCandidates } from "../utils/replacementFinder";

interface AbsenceManagementProps {
  shifts: Shift[];
  employees: Employee[];
  onAssignReplacement: (shiftId: number, employeeId: number) => void;
}

export default function AbsenceManagement({
  shifts,
  employees,
  onAssignReplacement,
}: AbsenceManagementProps) {
  const absentShifts = shifts.filter((shift) => shift.status === "absent");

  const openShifts = shifts.filter((shift) => shift.status === "open");

  const shiftsToHandle = [...absentShifts, ...openShifts];

  const candidatesByShift = useMemo(() => {
    return new Map(
      shiftsToHandle.map((shift) => [
        shift.id,
        findReplacementCandidates(shift, employees, shifts),
      ]),
    );
  }, [shiftsToHandle, employees, shifts]);

  const getEmployeeName = (employeeId: number | null) => {
    if (!employeeId) return "Ei määritetty";

    return (
      employees.find((employee) => employee.id === employeeId)?.name ??
      "Tuntematon työntekijä"
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-slate-800">
          Poissaolot ja sijaiset
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Tarkastele täyttämättömiä vuoroja ja etsi niihin sopiva sijainen.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Poissaolot</p>
          <p className="mt-2 text-2xl font-semibold text-red-600">
            {absentShifts.length}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Avoimet vuorot</p>
          <p className="mt-2 text-2xl font-semibold text-amber-600">
            {openShifts.length}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Sijaisia vaativat vuorot</p>
          <p className="mt-2 text-2xl font-semibold text-slate-800">
            {shiftsToHandle.length}
          </p>
        </div>
      </div>

      {shiftsToHandle.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
          <CheckCircle2 className="mx-auto mb-3 text-emerald-500" size={32} />
          <h3 className="font-semibold text-slate-800">
            Ei käsiteltäviä poissaoloja
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Kaikki työvuorot ovat tällä hetkellä täytettyinä.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {shiftsToHandle.map((shift) => {
            const candidates = candidatesByShift.get(shift.id) ?? [];
            const isAbsence = shift.status === "absent";

            return (
              <div
                key={shift.id}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      {isAbsence ? (
                        <AlertCircle size={18} className="text-red-500" />
                      ) : (
                        <Clock size={18} className="text-amber-500" />
                      )}
                      <h3 className="font-semibold text-slate-800">
                        {shift.location}
                      </h3>
                    </div>

                    <div className="mt-2 space-y-1 text-sm text-slate-500">
                      <p className="flex items-center gap-2">
                        <MapPin size={14} />
                        {shift.address}
                      </p>
                      <p className="flex items-center gap-2">
                        <Clock size={14} />
                        {shift.startTime}–{shift.endTime}
                      </p>
                      <p className="flex items-center gap-2">
                        <UserRound size={14} />
                        {isAbsence
                          ? `Poissa: ${getEmployeeName(shift.employeeId)}`
                          : "Työntekijää ei ole vielä määritetty"}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      isAbsence
                        ? "bg-red-50 text-red-700"
                        : "bg-amber-50 text-amber-700"
                    }`}
                  >
                    {isAbsence ? "Poissaolo" : "Avoin vuoro"}
                  </span>
                </div>

                <div className="mt-4 border-t border-slate-100 pt-4">
                  <h4 className="mb-3 text-sm font-semibold text-slate-700">
                    Sopivat sijaiset
                  </h4>

                  {candidates.length === 0 ? (
                    <p className="rounded-lg bg-slate-50 p-3 text-sm text-slate-500">
                      Sopivaa sijaista ei löytynyt. Tarkista työntekijöiden
                      osaamiset ja työvuorot.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {candidates.map((candidate) => (
                        <div
                          key={candidate.id}
                          className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-slate-50 p-3"
                        >
                          <div>
                            <p className="text-sm font-medium text-slate-800">
                              {candidate.name}
                            </p>
                            <p className="mt-1 text-xs text-slate-500">
                              Osaaminen: {candidate.skills.join(", ")}
                            </p>
                          </div>

                          <button
                            onClick={() =>
                              onAssignReplacement(shift.id, candidate.id)
                            }
                            className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
                          >
                            Valitse sijaiseksi
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
