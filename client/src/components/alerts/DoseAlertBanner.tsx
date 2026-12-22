import { BellRing, Check, SkipForward } from 'lucide-react';
import type { DoseLog } from '../../types/medication';
import { Button } from '../ui/Button';

interface DoseAlertBannerProps {
  pendingDose: DoseLog | null;
  timezone: string;
  onLogDose: (logId: string, status: 'TAKEN' | 'SKIPPED') => void;
}

export function DoseAlertBanner({
  pendingDose,
  timezone,
  onLogDose,
}: DoseAlertBannerProps) {
  if (!pendingDose) {
    return (
      <div
        id="alerts"
        className="flex flex-col gap-3 border border-taken/25 bg-taken-bg px-6 py-5 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="flex items-start gap-3">
          <Check size={20} className="mt-0.5 shrink-0 text-taken" />
          <div>
            <p className="font-sans text-[11px] font-medium uppercase tracking-[1.6px] text-taken">
              All Caught Up · {timezone}
            </p>
            <p className="mt-1 font-sans text-[15px] font-light text-ink">
              No pending doses require attention right now. Your adherence log is up to date.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const formattedTime = new Date(pendingDose.scheduledFor).toLocaleTimeString(
    [],
    {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: timezone,
    },
  );

  return (
    <section
      id="alerts"
      role="alert"
      aria-live="polite"
      className="flex flex-col gap-6 border-2 border-ink bg-cream px-6 py-6 md:flex-row md:items-center md:justify-between md:px-8"
    >
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-ink text-cream">
          <BellRing size={22} />
        </div>
        <div className="flex flex-col gap-1">
          <span className="font-sans text-[10px] font-medium uppercase tracking-[2px] text-pending">
            Dose Due · {formattedTime} ({timezone})
          </span>
          <h3 className="font-serif text-[32px] font-light leading-none text-ink">
            {pendingDose.medicationName}{' '}
            <span className="italic text-[26px]">{pendingDose.dosage}</span>
          </h3>
          {pendingDose.notes && (
            <p className="font-sans text-[15px] font-light text-body">
              {pendingDose.notes}
            </p>
          )}
          <p className="font-sans text-[12px] font-light text-muted">
            Unanswered doses automatically transition to Missed after the 2-hour grace period.
          </p>
        </div>
      </div>

      {/* Generous accessible one-click touch targets for elderly users */}
      <div className="flex flex-wrap items-center gap-3">
        <Button
          onClick={() => onLogDose(pendingDose.id, 'TAKEN')}
          className="min-h-[48px] min-w-[140px] bg-taken border-taken text-white hover:bg-[#244A37] hover:border-[#244A37]"
        >
          <Check size={16} />
          Taken
        </Button>
        <Button
          variant="outline"
          onClick={() => onLogDose(pendingDose.id, 'SKIPPED')}
          className="min-h-[48px] min-w-[140px]"
        >
          <SkipForward size={16} />
          Skipped
        </Button>
      </div>
    </section>
  );
}
