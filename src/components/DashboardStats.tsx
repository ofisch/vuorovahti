import {
  CalendarDays,
  CheckCircle2,
  AlertCircle,
  Users,
  ArrowUpRight,
} from "lucide-react";

import type { Shift } from "../types";

interface DashboardStatsProps {
  shifts: Shift[];
}

// Näyttää työvuorojen kokonaismäärän, täytetyt vuorot, avoimet vuorot ja tänään työskentelevien henkilöiden määrän.

export default function DashboardStats({ shifts }: DashboardStatsProps) {
  const totalShifts = shifts.length;

  const assignedShifts = shifts.filter(
    (shift) => shift.status === "assigned",
  ).length;

  const openShifts = shifts.filter(
    (shift) => shift.status === "open" || shift.status === "absent",
  ).length;

  const workingEmployees = new Set(
    shifts
      .filter((shift) => shift.status === "assigned")
      .map((shift) => shift.employeeId)
      .filter((id) => id !== null),
  ).size;

  const stats = [
    {
      label: "Työvuoroja yhteensä",
      value: totalShifts,
      description: "Päivän kaikki työvuorot",
      icon: CalendarDays,
      iconColor: "text-blue-700",
      iconBackground: "bg-blue-50",
      accent: "border-l-blue-600",
    },
    {
      label: "Täytetyt työvuorot",
      value: assignedShifts,
      description: "Työntekijä määritetty",
      icon: CheckCircle2,
      iconColor: "text-emerald-700",
      iconBackground: "bg-emerald-50",
      accent: "border-l-emerald-600",
    },
    {
      label: "Avoimet työvuorot",
      value: openShifts,
      description: "Vaativat toimenpiteitä",
      icon: AlertCircle,
      iconColor: "text-amber-700",
      iconBackground: "bg-amber-50",
      accent: "border-l-amber-500",
    },
    {
      label: "Työssä tänään",
      value: workingEmployees,
      description: "Eri työntekijää",
      icon: Users,
      iconColor: "text-violet-700",
      iconBackground: "bg-violet-50",
      accent: "border-l-violet-500",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.label}
            className={`rounded-2xl border border-slate-200 border-l-4 ${stat.accent} bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md`}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  {stat.label}
                </p>

                <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
                  {stat.value}
                </p>
              </div>

              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.iconBackground}`}
              >
                <Icon size={21} className={stat.iconColor} />
              </div>
            </div>

            <div className="mt-4 flex items-center gap-1.5 border-t border-slate-100 pt-3">
              <ArrowUpRight size={14} className="text-slate-400" />
              <p className="text-xs text-slate-500">{stat.description}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
