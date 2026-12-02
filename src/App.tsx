import { useState, useEffect } from "react";
import { AlertTriangle, ArrowRight } from "lucide-react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import DashboardStats from "./components/DashboardStats";
import ShiftOverview from "./components/ShiftOverview";
import RecentActivity from "./components/RecentActivity";
import ShiftManagement from "./components/ShiftManagement";
import AddShiftModal from "./components/AddShiftModal";
import AbsenceManagement from "./components/AbsenceManagement";

import {
  employees,
  shifts as initialShifts,
  activities as initialActivities,
} from "./data/mockData";

import type { Page, Shift, Activity } from "./types";

function App() {
  const [activePage, setActivePage] = useState<Page>("dashboard");

  const [shifts, setShifts] = useState<Shift[]>(initialShifts);

  const [activities, setActivities] = useState<Activity[]>(initialActivities);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // ilmoitus, esim. "Työvuoro merkitty poissaoloksi" tai "Sijainen määritetty"
  const [notification, setNotification] = useState<{
    message: string;
    type: Activity["type"];
  } | null>(null);

  // Poistaa ilmoituksen 3,5 sekunnin kuluttua
  useEffect(() => {
    if (!notification) return;

    const timer = window.setTimeout(() => {
      setNotification(null);
    }, 3500);

    return () => window.clearTimeout(timer);
  }, [notification]);

  const addActivity = (
    title: string,
    description: string,
    type: Activity["type"] = "info",
  ) => {
    const newActivity: Activity = {
      id: Date.now(),
      title,
      description,
      time: new Date().toLocaleTimeString("fi-FI", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      type,
    };

    setActivities((current) => [newActivity, ...current]);

    // lähetetään ilmoitus
    setNotification({ message: title, type });
  };

  const handleMarkAbsent = (shiftId: number) => {
    const shift = shifts.find((item) => item.id === shiftId);

    if (!shift) return;

    const employee = employees.find((item) => item.id === shift.employeeId);

    setShifts((current) =>
      current.map((item) =>
        item.id === shiftId ? { ...item, status: "absent" } : item,
      ),
    );

    addActivity(
      "Työvuoro merkitty poissaoloksi",
      `${employee?.name ?? "Työntekijä"} – ${shift.location}`,
      "warning",
    );
  };

  const handleAssignReplacement = (shiftId: number, employeeId: number) => {
    const shift = shifts.find((item) => item.id === shiftId);
    const employee = employees.find((item) => item.id === employeeId);

    if (!shift || !employee) return;

    setShifts((current) =>
      current.map((item) =>
        item.id === shiftId
          ? {
              ...item,
              employeeId,
              status: "assigned",
            }
          : item,
      ),
    );

    addActivity(
      "Sijainen määritetty",
      `${employee.name} – ${shift.location}`,
      "success",
    );
  };

  const openShifts = shifts.filter(
    (shift) => shift.status === "open" || shift.status === "absent",
  );

  const currentDate = new Intl.DateTimeFormat("fi-FI", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());

  const handleAddShift = (newShift: Shift) => {
    setShifts((current) => [...current, newShift]);

    const employee = employees.find((item) => item.id === newShift.employeeId);

    addActivity(
      "Uusi työvuoro lisätty",
      `${employee?.name ?? "Ei määritetty"} – ${newShift.location}`,
      "info",
    );
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar activePage={activePage} onNavigate={setActivePage} />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header activePage={activePage} />

        {notification && (
          <div
            role="status"
            className={`fixed right-6 top-6 z-50 flex items-center gap-3 rounded-xl px-5 py-4 shadow-lg ${
              notification.type === "success"
                ? "bg-emerald-600 text-white"
                : notification.type === "warning"
                  ? "bg-amber-500 text-white"
                  : "bg-slate-800 text-white"
            }`}
          >
            <span className="text-sm font-medium">{notification.message}</span>

            <button
              onClick={() => setNotification(null)}
              className="ml-2 text-white/80 hover:text-white"
              aria-label="Sulje ilmoitus"
            >
              ×
            </button>
          </div>
        )}

        <main className="min-w-0 flex-1 p-4 pb-24 sm:p-6 md:p-8">
          {activePage === "dashboard" && (
            <div className="mx-auto max-w-7xl space-y-8">
              <div>
                <p className="text-sm font-medium capitalize text-blue-600">
                  {currentDate}
                </p>

                <h3 className="mt-2 text-2xl font-bold text-slate-900">
                  Päivän tilanne
                </h3>

                <p className="mt-2 text-slate-500">
                  Tässä on yhteenveto siivousyrityksen tämän päivän työvuoroista
                  ja tapahtumista.
                </p>
              </div>

              <DashboardStats shifts={shifts} />

              {openShifts.length > 0 && (
                <div className="flex flex-col gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                      <AlertTriangle className="h-6 w-6" />
                    </div>

                    <div>
                      <p className="font-semibold text-amber-900">
                        Huomio: avoimia työvuoroja
                      </p>

                      <p className="mt-1 text-sm text-amber-800">
                        {openShifts.length} työvuoroa tarvitsee työntekijän.
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setActivePage("absences")}
                    className="flex items-center gap-2 text-sm font-semibold text-amber-900 hover:underline"
                  >
                    Tarkastele
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )}
              <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.6fr_1fr]">
                <ShiftOverview shifts={shifts} employees={employees} />

                <RecentActivity activities={activities} />
              </div>
            </div>
          )}

          {activePage === "shifts" && (
            <ShiftManagement
              shifts={shifts}
              employees={employees}
              onAddShift={() => setIsAddModalOpen(true)}
              onMarkAbsent={handleMarkAbsent}
            />
          )}

          {activePage === "absences" && (
            <AbsenceManagement
              shifts={shifts}
              employees={employees}
              onAssignReplacement={handleAssignReplacement}
            />
          )}
        </main>
      </div>

      {isAddModalOpen && (
        <AddShiftModal
          employees={employees}
          existingShifts={shifts}
          onClose={() => setIsAddModalOpen(false)}
          onAdd={handleAddShift}
        />
      )}
    </div>
  );
}

export default App;
