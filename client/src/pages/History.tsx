import { useMemo, useState } from 'react';
import { Printer } from 'lucide-react';
import { AdherenceLogTable } from '../components/history/AdherenceLogTable';
import { Button } from '../components/ui/Button';
import { INITIAL_DOSE_LOGS, INITIAL_PROFILE } from '../data/mockMedications';
import type { DoseStatus } from '../types/medication';

const STATUS_FILTERS: Array<'ALL' | DoseStatus> = [
  'ALL',
  'TAKEN',
  'MISSED',
  'SKIPPED',
  'PENDING',
];

export function History() {
  const [statusFilter, setStatusFilter] = useState<'ALL' | DoseStatus>('ALL');

  const filteredLogs = useMemo(() => {
    const sorted = [...INITIAL_DOSE_LOGS].sort(
      (a, b) =>
        new Date(b.scheduledFor).getTime() - new Date(a.scheduledFor).getTime(),
    );
    if (statusFilter === 'ALL') return sorted;
    return sorted.filter((log) => log.status === statusFilter);
  }, [statusFilter]);

  const counts = useMemo(() => {
    const total = INITIAL_DOSE_LOGS.length;
    const taken = INITIAL_DOSE_LOGS.filter((l) => l.status === 'TAKEN').length;
    const missed = INITIAL_DOSE_LOGS.filter((l) => l.status === 'MISSED').length;
    const completed = taken + missed;
    const rate = completed > 0 ? Math.round((taken / completed) * 100) : 0;
    return { total, taken, missed, rate };
  }, []);

  return (
    <div className="w-full bg-white pb-[90px]">
      {/* Page Header Band */}
      <section className="w-full bg-cream px-6 md:px-[50px] py-14 border-b border-divider/70">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-3">
            <span className="font-sans text-[10px] uppercase tracking-[2px] text-body">
              Doctor Consultation View · {INITIAL_PROFILE.fullName}
            </span>
            <h1 className="font-serif text-[44px] md:text-[56px] font-light leading-none text-ink">
              Adherence <span className="italic">History</span>
            </h1>
            <p className="max-w-[560px] font-sans text-[16px] font-light leading-[24px] text-body">
              A chronological record of Taken, Missed, Skipped and Pending doses
              computed in the patient’s timezone ({INITIAL_PROFILE.timezone}).
            </p>
          </div>
          <Button
            variant="outline"
            onClick={() => window.print()}
            className="no-print"
          >
            <Printer size={15} />
            Print Consultation Summary
          </Button>
        </div>
      </section>

      <div className="mx-auto flex max-w-[1280px] flex-col gap-10 px-6 md:px-[50px] pt-12">
        {/* Summary KPIs */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="border border-divider bg-cream/60 p-6">
            <p className="font-sans text-[10px] uppercase tracking-[1.8px] text-muted">
              Adherence Rate
            </p>
            <p className="mt-2 font-serif text-[42px] font-light leading-none text-ink">
              {counts.rate}%
            </p>
          </div>
          <div className="border border-divider bg-white p-6">
            <p className="font-sans text-[10px] uppercase tracking-[1.8px] text-muted">
              Doses Taken
            </p>
            <p className="mt-2 font-serif text-[42px] font-light leading-none text-taken">
              {counts.taken}
            </p>
          </div>
          <div className="border border-divider bg-white p-6">
            <p className="font-sans text-[10px] uppercase tracking-[1.8px] text-muted">
              Doses Missed
            </p>
            <p className="mt-2 font-serif text-[42px] font-light leading-none text-missed">
              {counts.missed}
            </p>
          </div>
          <div className="border border-divider bg-white p-6">
            <p className="font-sans text-[10px] uppercase tracking-[1.8px] text-muted">
              Total Logged
            </p>
            <p className="mt-2 font-serif text-[42px] font-light leading-none text-ink">
              {counts.total}
            </p>
          </div>
        </div>

        {/* Status Filters */}
        <div className="no-print flex flex-wrap items-center gap-2">
          {STATUS_FILTERS.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`px-4 py-2 font-sans text-[11px] uppercase tracking-[1.4px] border transition-colors cursor-pointer ${
                statusFilter === status
                  ? 'bg-ink text-cream border-ink'
                  : 'bg-white text-body border-divider hover:border-ink'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Chronological Table */}
        <AdherenceLogTable
          logs={filteredLogs}
          timezone={INITIAL_PROFILE.timezone}
        />
      </div>
    </div>
  );
}
