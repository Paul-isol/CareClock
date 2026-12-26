import { Archive, Clock, Pencil, RotateCcw } from 'lucide-react';
import { DAY_LABELS } from '../../data/mockMedications';
import type { Medication } from '../../types/medication';
import { Button } from '../ui/Button';

interface MedicationCardProps {
  medication: Medication;
  onEdit: (medication: Medication) => void;
  onToggleArchive: (medicationId: string) => void;
}

function formatDays(days: number[]) {
  if (days.length === 7) return 'Every day';
  return days.map((d) => DAY_LABELS[d - 1] ?? '').filter(Boolean).join(', ');
}

export function MedicationCard({
  medication,
  onEdit,
  onToggleArchive,
}: MedicationCardProps) {
  return (
    <article
      className={`flex h-full flex-col justify-between gap-6 border p-7 transition-colors ${
        medication.isActive
          ? 'border-divider bg-white hover:border-ink/40'
          : 'border-divider/70 bg-cream/55 opacity-85'
      }`}
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span
              className={`inline-block px-2.5 py-1 font-sans text-[10px] font-medium uppercase tracking-[1.6px] ${
                medication.isActive
                  ? 'bg-taken-bg text-taken'
                  : 'bg-skipped-bg text-skipped'
              }`}
            >
              {medication.isActive ? 'Active' : 'Archived'}
            </span>
            <h3 className="mt-3 font-serif text-[34px] font-light leading-none text-ink">
              {medication.name}
            </h3>
            <p className="mt-1 font-sans text-[15px] font-medium text-body">
              {medication.dosage}
            </p>
          </div>
        </div>

        <p className="font-sans text-[15px] font-light leading-[23px] text-body">
          {medication.instructions}
        </p>

        <div className="flex flex-col gap-2 border-t border-divider/70 pt-4">
          <p className="font-sans text-[10px] font-medium uppercase tracking-[1.8px] text-muted">
            Schedules
          </p>
          {medication.schedules.map((sch) => (
            <div
              key={sch.id}
              className="flex items-center justify-between gap-3 font-sans text-[14px] text-ink"
            >
              <span className="inline-flex items-center gap-2 font-medium">
                <Clock size={14} className="text-body" />
                {sch.reminderTime}
              </span>
              <span className="text-body font-light">
                {formatDays(sch.daysOfWeek)}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <Button
          variant="outline"
          onClick={() => onEdit(medication)}
          className="px-5 py-2.5"
        >
          <Pencil size={13} />
          Edit
        </Button>
        <Button
          variant="subtle"
          onClick={() => onToggleArchive(medication.id)}
          className="px-5 py-2.5"
        >
          {medication.isActive ? (
            <>
              <Archive size={13} />
              Archive
            </>
          ) : (
            <>
              <RotateCcw size={13} />
              Restore
            </>
          )}
        </Button>
      </div>
    </article>
  );
}
