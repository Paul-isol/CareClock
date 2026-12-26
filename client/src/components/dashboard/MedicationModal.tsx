import { useEffect, useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import type { Medication } from '../../types/medication';
import { DAY_LABELS } from '../../data/mockMedications';
import { Button } from '../ui/Button';

export interface MedicationFormValues {
  name: string;
  dosage: string;
  instructions: string;
  reminderTime: string;
  daysOfWeek: number[];
}

interface MedicationModalProps {
  isOpen: boolean;
  editingMedication: Medication | null;
  onClose: () => void;
  onSubmit: (values: MedicationFormValues) => void;
}

export function MedicationModal({
  isOpen,
  editingMedication,
  onClose,
  onSubmit,
}: MedicationModalProps) {
  const [name, setName] = useState('');
  const [dosage, setDosage] = useState('');
  const [instructions, setInstructions] = useState('');
  const [reminderTime, setReminderTime] = useState('08:00');
  const [daysOfWeek, setDaysOfWeek] = useState<number[]>([1, 2, 3, 4, 5, 6, 7]);

  useEffect(() => {
    if (editingMedication) {
      setName(editingMedication.name);
      setDosage(editingMedication.dosage);
      setInstructions(editingMedication.instructions);
      setReminderTime(editingMedication.schedules[0]?.reminderTime ?? '08:00');
      setDaysOfWeek(
        editingMedication.schedules[0]?.daysOfWeek ?? [1, 2, 3, 4, 5, 6, 7],
      );
    } else {
      setName('');
      setDosage('');
      setInstructions('');
      setReminderTime('08:00');
      setDaysOfWeek([1, 2, 3, 4, 5, 6, 7]);
    }
  }, [editingMedication, isOpen]);

  if (!isOpen) return null;

  const toggleDay = (day: number) => {
    setDaysOfWeek((prev) =>
      prev.includes(day)
        ? prev.length > 1
          ? prev.filter((d) => d !== day)
          : prev
        : [...prev, day].sort((a, b) => a - b),
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !dosage.trim()) return;
    onSubmit({
      name: name.trim(),
      dosage: dosage.trim(),
      instructions: instructions.trim() || 'Take as prescribed by your physician.',
      reminderTime,
      daysOfWeek,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="medication-modal-title"
    >
      <div className="w-full max-w-[540px] border border-divider bg-cream p-8 shadow-2xl">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <span className="font-sans text-[10px] uppercase tracking-[2px] text-body">
              {editingMedication ? 'Update Prescription' : 'New Prescription'}
            </span>
            <h2
              id="medication-modal-title"
              className="mt-1 font-serif text-[36px] font-light leading-none text-ink"
            >
              {editingMedication ? 'Edit Medication' : 'Add Medication'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 text-body hover:text-ink cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <label className="flex flex-col gap-1.5">
              <span className="font-sans text-[11px] font-medium uppercase tracking-[1.5px] text-body">
                Medication Name
              </span>
              <input
                type="text"
                required
                placeholder="e.g. Metformin"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-[44px] border-b border-ink/40 bg-white/70 px-3 font-sans text-[15px] text-ink focus:border-ink focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-sans text-[11px] font-medium uppercase tracking-[1.5px] text-body">
                Dosage
              </span>
              <input
                type="text"
                required
                placeholder="e.g. 500 mg"
                value={dosage}
                onChange={(e) => setDosage(e.target.value)}
                className="h-[44px] border-b border-ink/40 bg-white/70 px-3 font-sans text-[15px] text-ink focus:border-ink focus:outline-none"
              />
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="font-sans text-[11px] font-medium uppercase tracking-[1.5px] text-body">
              Instructions
            </span>
            <textarea
              rows={2}
              placeholder="Take with breakfast and water."
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              className="resize-none border-b border-ink/40 bg-white/70 p-3 font-sans text-[15px] text-ink focus:border-ink focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-sans text-[11px] font-medium uppercase tracking-[1.5px] text-body">
              Reminder Time (Patient Local Time)
            </span>
            <input
              type="time"
              required
              value={reminderTime}
              onChange={(e) => setReminderTime(e.target.value)}
              className="h-[44px] w-full max-w-[200px] border-b border-ink/40 bg-white/70 px-3 font-sans text-[15px] text-ink focus:border-ink focus:outline-none"
            />
          </label>

          <div className="flex flex-col gap-2">
            <span className="font-sans text-[11px] font-medium uppercase tracking-[1.5px] text-body">
              Days of Week
            </span>
            <div className="flex flex-wrap gap-2">
              {DAY_LABELS.map((label, idx) => {
                const dayNumber = idx + 1; // 1 = Mon .. 7 = Sun
                const active = daysOfWeek.includes(dayNumber);
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => toggleDay(dayNumber)}
                    className={`min-w-[46px] px-2.5 py-2 font-sans text-[12px] uppercase tracking-[0.8px] border transition-colors cursor-pointer ${
                      active
                        ? 'bg-ink text-cream border-ink'
                        : 'bg-white text-body border-divider hover:border-ink'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-2 flex items-center justify-end gap-3">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">
              {editingMedication ? 'Save Changes' : 'Add Medication'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
