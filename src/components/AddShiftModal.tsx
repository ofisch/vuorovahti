import { useState } from "react";
import { X } from "lucide-react";

import type { Employee, Shift } from "../types";

interface AddShiftModalProps {
  employees: Employee[];
  existingShifts: Shift[];
  onClose: () => void;
  onAdd: (shift: Shift) => void;
}

export default function AddShiftModal({
  employees,
  existingShifts,
  onClose,
  onAdd,
}: AddShiftModalProps) {
  const [employeeId, setEmployeeId] = useState("");
  const [location, setLocation] = useState("");
  const [address, setAddress] = useState("");
  const [startTime, setStartTime] = useState("08:00");
  const [endTime, setEndTime] = useState("12:00");
  const [requiredSkill, setRequiredSkill] = useState("Toimistosiivous");
  const [error, setError] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!location.trim() || !address.trim()) {
      setError("Täytä kaikki pakolliset kentät.");
      return;
    }

    if (startTime >= endTime) {
      setError("Työvuoron päättymisajan täytyy olla alkamisaikaa myöhempi.");
      return;
    }

    if (employeeId) {
      const selectedEmployee = employees.find(
        (employee) => employee.id === Number(employeeId),
      );

      if (!selectedEmployee?.skills.includes(requiredSkill)) {
        setError("Valitulla työntekijällä ei ole vaadittavaa osaamista.");
        return;
      }

      const hasConflict = existingShifts.some((shift) => {
        if (shift.employeeId !== Number(employeeId)) return false;
        if (shift.status !== "assigned") return false;

        return startTime < shift.endTime && endTime > shift.startTime;
      });

      if (hasConflict) {
        setError("Työntekijällä on jo toinen työvuoro samaan aikaan.");
        return;
      }
    }

    const newShift: Shift = {
      id: Date.now(),
      employeeId: employeeId ? Number(employeeId) : null,
      location: location.trim(),
      address: address.trim(),
      startTime,
      endTime,
      requiredSkills: [requiredSkill],
      status: employeeId ? "assigned" : "open",
    };

    onAdd(newShift);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-100 p-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Lisää työvuoro</h2>
            <p className="mt-1 text-sm text-slate-500">
              Täytä uuden työvuoron tiedot.
            </p>
          </div>

          <button
            onClick={onClose}
            aria-label="Sulje"
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-6">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Työntekijä
            </label>

            <select
              value={employeeId}
              onChange={(event) => setEmployeeId(event.target.value)}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="">Ei vielä määritetty</option>

              {employees.map((employee) => (
                <option key={employee.id} value={employee.id}>
                  {employee.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Siivouskohde
            </label>

            <input
              required
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              placeholder="Esim. Toimisto F"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Osoite
            </label>

            <input
              required
              value={address}
              onChange={(event) => setAddress(event.target.value)}
              placeholder="Esim. Mallikatu 12"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Alkamisaika
              </label>

              <input
                type="time"
                required
                value={startTime}
                onChange={(event) => setStartTime(event.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Päättymisaika
              </label>

              <input
                type="time"
                required
                value={endTime}
                onChange={(event) => setEndTime(event.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Vaadittava osaaminen
            </label>

            <select
              value={requiredSkill}
              onChange={(event) => setRequiredSkill(event.target.value)}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
            >
              <option>Toimistosiivous</option>
              <option>Perussiivous</option>
              <option>Ikkunanpesu</option>
              <option>Lattianhoito</option>
            </select>
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              Peruuta
            </button>

            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Lisää työvuoro
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
