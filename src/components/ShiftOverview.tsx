import { Clock, MapPin, UserRound, CalendarDays } from "lucide-react";

import type { Employee, Shift } from "../types";

interface ShiftOverviewProps {
  shifts: Shift[];
  employees: Employee[];
}

export default function ShiftOverview({
  shifts,
  employees,
}: ShiftOverviewProps) {
  const getEmployee = (employeeId: number | null) => {
    return employees.find((employee) => employee.id === employeeId);
  };

  const statusConfig = {
    assigned: {
      label: "Vahvistettu",
      style: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
      dot: "bg-emerald-500",
    },
    absent: {
      label: "Poissaolo",
      style: "bg-red-50 text-red-700 ring-red-600/20",
      dot: "bg-red-500",
    },
    open: {
      label: "Avoin vuoro",
      style: "bg-amber-50 text-amber-700 ring-amber-600/20",
      dot: "bg-amber-500",
    },
  };

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
        <div>
          <h3 className="font-semibold text-slate-900">Päivän työvuorot</h3>
          <p className="mt-1 text-sm text-slate-500">
            Yhteenveto päivän suunnitelluista vuoroista
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-500">
          <CalendarDays size={16} />
          {shifts.length} vuoroa
        </div>
      </div>

      {shifts.length === 0 ? (
        <div className="p-10 text-center">
          <CalendarDays className="mx-auto mb-3 text-slate-300" size={32} />
          <p className="font-medium text-slate-700">Ei työvuoroja</p>
          <p className="mt-1 text-sm text-slate-500">
            Lisää ensimmäinen työvuoro aloittaaksesi.
          </p>
        </div>
      ) : (
        <>
          {/* Desktop-taulukko */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Työntekijä
                  </th>
                  <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Työkohde
                  </th>
                  <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Työaika
                  </th>
                  <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Tila
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {shifts.map((shift) => {
                  const employee = getEmployee(shift.employeeId);
                  const status = statusConfig[shift.status];

                  return (
                    <tr
                      key={shift.id}
                      className="transition hover:bg-slate-50/80"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-sm font-semibold text-[#173b63]">
                            {employee?.name
                              ? employee.name
                                  .split(" ")
                                  .map((part) => part[0])
                                  .join("")
                              : "?"}
                          </div>

                          <span className="text-sm font-medium text-slate-800">
                            {employee?.name ?? "Ei määritetty"}
                          </span>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <p className="text-sm font-medium text-slate-800">
                          {shift.location}
                        </p>
                        <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                          <MapPin size={12} />
                          {shift.address}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <Clock size={15} className="text-slate-400" />
                          {shift.startTime}–{shift.endTime}
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium ring-1 ring-inset ${status.style}`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${status.dot}`}
                          />
                          {status.label}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobiilinäkymä */}
          <div className="divide-y divide-slate-100 md:hidden">
            {shifts.map((shift) => {
              const employee = getEmployee(shift.employeeId);
              const status = statusConfig[shift.status];

              return (
                <div key={shift.id} className="space-y-3 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-800">
                        {shift.location}
                      </p>
                      <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                        <MapPin size={12} />
                        {shift.address}
                      </p>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${status.style}`}
                    >
                      {status.label}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <UserRound size={14} />
                      {employee?.name ?? "Ei määritetty"}
                    </span>

                    <span className="flex items-center gap-1.5">
                      <Clock size={14} />
                      {shift.startTime}–{shift.endTime}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}
