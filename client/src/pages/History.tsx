import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Printer } from 'lucide-react';
import { AdherenceLogTable } from '../components/history/AdherenceLogTable';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import { fetchDoseLogs, type AdherenceSummary } from '../api/doseLogApi';
import { getApiErrorMessage } from '../api/axios';
import type { DoseLog, DoseStatus } from '../types/medication';

const STATUS_FILTERS: Array<'ALL' | DoseStatus> = [
  'ALL',
  'TAKEN',
  'MISSED',
  'SKIPPED',
  'PENDING',
];

const EMPTY_SUMMARY: AdherenceSummary = {
  total: 0,
  taken: 0,
  missed: 0,
  skipped: 0,
  pending: 0,
  adherenceRate: 0,
};

export function History() {
  const { user } = useAuth();
  const [statusFilter, setStatusFilter] = useState<'ALL' | DoseStatus>('ALL');
  const [logs, setLogs] = useState<DoseLog[]>([]);
  const [summary, setSummary] = useState<AdherenceSummary>(EMPTY_SUMMARY);
  const [timezone, setTimezone] = useState<string>(user?.timezone ?? 'UTC');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchDoseLogs(statusFilter)
      .then((res) => {
        if (!active) return;
        setLogs(res.logs);
        setSummary(res.summary);
        setTimezone(res.timezone);
      })
      .catch((error) => {
        if (!active) return;
        toast.error(getApiErrorMessage(error, 'Failed to load adherence history.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [statusFilter]);

  return (
    <div className="w-full bg-white pb-[90px]">
      {/* Page Header Band */}
      <section className="w-full bg-cream px-6 md:px-[50px] py-14 border-b border-divider/70">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-3">
            <span className="font-sans text-[10px] uppercase tracking-[2px] text-body">
              Doctor Consultation View · {user?.fullName ?? 'Patient'}
            </span>
            <h1 className="font-serif text-[44px] md:text-[56px] font-light leading-none text-ink">
              Adherence <span className="italic">History</span>
            </h1>
            <p className="max-w-[560px] font-sans text-[16px] font-light leading-[24px] text-body">
              A chronological record of Taken, Missed, Skipped and Pending doses
              computed in the patient’s timezone ({timezone}).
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
              {summary.adherenceRate}%
            </p>
          </div>
          <div className="border border-divider bg-white p-6">
            <p className="font-sans text-[10px] uppercase tracking-[1.8px] text-muted">
              Doses Taken
            </p>
            <p className="mt-2 font-serif text-[42px] font-light leading-none text-taken">
              {summary.taken}
            </p>
          </div>
          <div className="border border-divider bg-white p-6">
            <p className="font-sans text-[10px] uppercase tracking-[1.8px] text-muted">
              Doses Missed
            </p>
            <p className="mt-2 font-serif text-[42px] font-light leading-none text-missed">
              {summary.missed}
            </p>
          </div>
          <div className="border border-divider bg-white p-6">
            <p className="font-sans text-[10px] uppercase tracking-[1.8px] text-muted">
              Total Logged
            </p>
            <p className="mt-2 font-serif text-[42px] font-light leading-none text-ink">
              {summary.total}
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
        {loading ? (
          <p className="py-10 font-sans text-[15px] font-light text-muted">
            Loading dose history…
          </p>
        ) : (
          <AdherenceLogTable logs={logs} timezone={timezone} />
        )}
      </div>
    </div>
  );
}
