import {
  CheckCircle2,
  AlertCircle,
  Info,
  Clock,
  Activity as ActivityIcon,
} from "lucide-react";

import type { Activity } from "../types";

interface RecentActivityProps {
  activities: Activity[];
}

export default function RecentActivity({ activities }: RecentActivityProps) {
  const getActivityStyle = (type: Activity["type"]) => {
    switch (type) {
      case "success":
        return {
          icon: CheckCircle2,
          color: "text-emerald-600",
          background: "bg-emerald-50",
          line: "bg-emerald-100",
        };

      case "warning":
        return {
          icon: AlertCircle,
          color: "text-amber-600",
          background: "bg-amber-50",
          line: "bg-amber-100",
        };

      default:
        return {
          icon: Info,
          color: "text-blue-600",
          background: "bg-blue-50",
          line: "bg-blue-100",
        };
    }
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-slate-900">
            Viimeisimmät tapahtumat
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Sovelluksen viimeisimmät toiminnot
          </p>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 text-slate-500">
          <ActivityIcon size={19} />
        </div>
      </div>

      {activities.length === 0 ? (
        <div className="py-8 text-center">
          <Clock className="mx-auto mb-3 text-slate-300" size={28} />
          <p className="text-sm text-slate-500">Ei vielä tapahtumia.</p>
        </div>
      ) : (
        <div>
          {activities.slice(0, 6).map((activity, index) => {
            const style = getActivityStyle(activity.type);
            const Icon = style.icon;
            const isLast = index === Math.min(activities.length, 6) - 1;

            return (
              <div key={activity.id} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${style.background}`}
                  >
                    <Icon size={17} className={style.color} />
                  </div>

                  {!isLast && (
                    <div className={`my-1 min-h-5 w-px flex-1 ${style.line}`} />
                  )}
                </div>

                <div className="min-w-0 flex-1 pb-5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <p className="text-sm font-semibold text-slate-800">
                      {activity.title}
                    </p>

                    <span className="whitespace-nowrap text-xs text-slate-400">
                      {activity.time}
                    </span>
                  </div>

                  <p className="mt-1 text-sm text-slate-500">
                    {activity.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
