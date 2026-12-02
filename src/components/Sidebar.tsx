import {
  LayoutDashboard,
  CalendarDays,
  ClipboardList,
  CalendarCheck,
} from "lucide-react";

import type { Page } from "../types";

interface SidebarProps {
  activePage: Page;
  onNavigate: (page: Page) => void;
}

const navigation = [
  {
    id: "dashboard" as Page,
    label: "Yleiskatsaus",
    icon: LayoutDashboard,
  },
  {
    id: "shifts" as Page,
    label: "Työvuorot",
    icon: CalendarDays,
  },
  {
    id: "absences" as Page,
    label: "Poissaolot",
    icon: ClipboardList,
  },
];

export default function Sidebar({ activePage, onNavigate }: SidebarProps) {
  return (
    <>
      {/* Desktop-sivupalkki */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-white md:flex">
        <div className="flex h-20 items-center gap-3 border-b border-slate-100 px-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#173b63] text-white">
            <CalendarCheck size={23} />
          </div>

          <div>
            <h1 className="text-lg font-bold tracking-tight text-slate-900">
              Vuorovahti
            </h1>
            <p className="text-xs text-slate-400">Työvuorojen hallinta</p>
          </div>
        </div>

        <div className="px-4 pt-8">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Valikko
          </p>

          <nav className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium transition ${
                    isActive
                      ? "bg-[#eaf2fa] text-[#173b63]"
                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <Icon size={19} />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto border-t border-slate-100 p-5">
          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs font-semibold text-slate-700">
              Vuorovahti Demo
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              Työvuorojen suunnittelua ja päivittäistä hallintaa.
            </p>
          </div>
        </div>
      </aside>

      {/* Mobiilinavigaatio */}
      <nav className="fixed inset-x-0 bottom-0 z-40 flex border-t border-slate-200 bg-white px-2 pb-[env(safe-area-inset-bottom)] pt-2 shadow-[0_-4px_15px_rgba(15,23,42,0.05)] md:hidden">
        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-1 flex-col items-center gap-1 rounded-lg py-2 text-xs font-medium transition ${
                isActive
                  ? "text-[#173b63]"
                  : "text-slate-400 hover:text-slate-700"
              }`}
            >
              <Icon size={21} />
              {item.label}
              {isActive && (
                <span className="h-1 w-1 rounded-full bg-[#173b63]" />
              )}
            </button>
          );
        })}
      </nav>
    </>
  );
}
