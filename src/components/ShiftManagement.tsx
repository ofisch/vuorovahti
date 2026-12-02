import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Clock,
  MapPin,
  CheckCircle2,
  AlertCircle,
  UserX,
  Filter,
} from "lucide-react";

import type { Employee, Shift, ShiftStatus } from "../types";

interface ShiftManagementProps {
  shifts: Shift[];
  employees: Employee[];
  onAddShift: () => void;
  onMarkAbsent: (shiftId: number) => void;
}

type StatusFilter = "all" | ShiftStatus;

export default function ShiftManagement({
  shifts,
  employees,
  onAddShift,
  onMarkAbsent,
}: ShiftManagementProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");

  const getEmployee = (employeeId: number | null) =>
    employees.find((employee) => employee.id === employeeId);

  const filteredShifts = useMemo(() => {
    return shifts.filter((shift) => {
      const employee = employees.find((item) => item.id === shift.employeeId);

      const normalizedSearch = search.toLowerCase();

      const searchMatch =
        shift.location.toLowerCase().includes(normalizedSearch) ||
        shift.address.toLowerCase().includes(normalizedSearch) ||
        employee?.name.toLowerCase().includes(normalizedSearch);

      const statusMatch =
        statusFilter === "all" || shift.status === statusFilter;

      return searchMatch && statusMatch;
    });
  }, [shifts, employees, search, statusFilter]);

  const statusConfig: Record<
    ShiftStatus,
    { label: string; icon: typeof CheckCircle2; style: string }
  > = {
    assigned: {
      label: "Vahvistettu",
      icon: CheckCircle2,
      style: "bg-emerald-50 text-emerald-700",
    },
    absent: {
      label: "Poissa",
      icon: UserX,
      style: "bg-red-50 text-red-700",
    },
    open: {
      label: "Avoin",
      icon: AlertCircle,
      style: "bg-amber-50 text-amber-700",
    },
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h3 className="text-2xl font-bold text-slate-900">
            Työvuorojen hallinta
          </h3>
          <p className="mt-2 text-sm text-slate-500">
            Tarkastele ja hallitse yrityksen työvuoroja.
          </p>
        </div>

        <button
          onClick={onAddShift}
          className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          <Plus className="h-5 w-5" />
          Lisää työvuoro
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-sm text-slate-500">Kaikki työvuorot</p>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {shifts.length}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-sm text-slate-500">Vahvistetut</p>
          <p className="mt-2 text-2xl font-bold text-emerald-600">
            {shifts.filter((shift) => shift.status === "assigned").length}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-sm text-slate-500">Avoimet ja poissaolot</p>
          <p className="mt-2 text-2xl font-bold text-amber-600">
            {
              shifts.filter(
                (shift) => shift.status === "open" || shift.status === "absent",
              ).length
            }
          </p>
        </div>
      </div>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-slate-100 p-5 md:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Hae työntekijää tai siivouskohdetta..."
              className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="relative">
            <Filter className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

            <select
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(event.target.value as StatusFilter)
              }
              className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-8 text-sm outline-none focus:border-blue-500 md:w-52"
            >
              <option value="all">Kaikki tilat</option>
              <option value="assigned">Vahvistettu</option>
              <option value="open">Avoin</option>
              <option value="absent">Poissa</option>
            </select>
          </div>
        </div>

        <div className="border-b border-slate-100 px-5 py-3">
          <p className="text-sm text-slate-500">
            Näytetään {filteredShifts.length} / {shifts.length} työvuoroa
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-5 py-4 font-semibold">Työntekijä</th>
                <th className="px-5 py-4 font-semibold">Siivouskohde</th>
                <th className="px-5 py-4 font-semibold">Työaika</th>
                <th className="px-5 py-4 font-semibold">Osaaminen</th>
                <th className="px-5 py-4 font-semibold">Tila</th>

                <th className="px-4 py-3 text-left">Toiminnot</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredShifts.map((shift) => {
                const employee = getEmployee(shift.employeeId);
                const status = statusConfig[shift.status];
                const StatusIcon = status.icon;

                return (
                  <tr key={shift.id} className="hover:bg-slate-50">
                    <td className="whitespace-nowrap px-5 py-4">
                      <span className="text-sm font-medium text-slate-800">
                        {employee?.name ?? "Ei määritetty"}
                      </span>
                    </td>

                    <td className="min-w-48 px-5 py-4">
                      <div className="flex items-center gap-2 text-sm font-medium text-slate-800">
                        <MapPin className="h-4 w-4 text-slate-400" />
                        {shift.location}
                      </div>
                      <p className="mt-1 pl-6 text-xs text-slate-400">
                        {shift.address}
                      </p>
                    </td>

                    <td className="whitespace-nowrap px-5 py-4">
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Clock className="h-4 w-4 text-slate-400" />
                        {shift.startTime} – {shift.endTime}
                      </div>
                    </td>

                    <td className="min-w-48 px-5 py-4">
                      <div className="flex flex-wrap gap-1">
                        {shift.requiredSkills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </td>

                    <td className="whitespace-nowrap px-5 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${status.style}`}
                      >
                        <StatusIcon className="h-3.5 w-3.5" />
                        {status.label}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {shift.status === "assigned" && (
                        <button
                          onClick={() => onMarkAbsent(shift.id)}
                          className="rounded-lg px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
                        >
                          Ilmoita poissaolo
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}

              {filteredShifts.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-12 text-center">
                    <p className="font-medium text-slate-700">
                      Työvuoroja ei löytynyt
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      Kokeile muuttaa hakusanaa tai suodatusta.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
