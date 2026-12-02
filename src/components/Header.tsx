import { Bell, Search } from "lucide-react";
import type { Page } from "../types";

interface HeaderProps {
  activePage: Page;
}

const pageTitles: Record<Page, string> = {
  dashboard: "Yleiskatsaus",
  shifts: "Työvuorot",
  absences: "Poissaolot",
};

export default function Header({ activePage }: HeaderProps) {
  return (
    <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-8">
      <div>
        <h2 className="text-lg font-bold text-slate-900">
          {pageTitles[activePage]}
        </h2>
        <p className="text-sm text-slate-500">Tervetuloa Vuorovahtiin!</p>
      </div>

      <div className="flex items-center gap-5">
        <button
          aria-label="Hae"
          className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
        >
          <Search className="h-5 w-5" />
        </button>

        <button
          aria-label="Ilmoitukset"
          className="relative rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
        </button>

        <div className="flex items-center gap-3 border-l border-slate-200 pl-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
            TV
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-slate-800">
              Tiina Virtanen
            </p>
            <p className="text-xs text-slate-500">Työnjohtaja</p>
          </div>
        </div>
      </div>
    </header>
  );
}
