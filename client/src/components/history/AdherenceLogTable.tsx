import type { DoseLog, DoseStatus } from '../../types/medication';

interface AdherenceLogTableProps {
  logs: DoseLog[];
  timezone: string;
}

const statusBadge: Record<DoseStatus, { label: string; className: string }> = {
  TAKEN: {
    label: 'Taken',
    className: 'bg-taken-bg text-taken',
  },
  MISSED: {
    label: 'Missed',
    className: 'bg-missed-bg text-missed',
  },
  SKIPPED: {
    label: 'Skipped',
    className: 'bg-skipped-bg text-skipped',
  },
  PENDING: {
    label: 'Pending',
    className: 'bg-pending-bg text-pending',
  },
};

export function AdherenceLogTable({ logs, timezone }: AdherenceLogTableProps) {
  return (
    <div className="w-full overflow-x-auto border border-divider bg-white">
      <table className="w-full min-w-[680px] border-collapse text-left">
        <thead>
          <tr className="border-b border-divider bg-cream/70">
            <th className="px-6 py-4 font-sans text-[10px] font-medium uppercase tracking-[1.8px] text-body">
              Scheduled For ({timezone})
            </th>
            <th className="px-6 py-4 font-sans text-[10px] font-medium uppercase tracking-[1.8px] text-body">
              Medication
            </th>
            <th className="px-6 py-4 font-sans text-[10px] font-medium uppercase tracking-[1.8px] text-body">
              Status
            </th>
            <th className="px-6 py-4 font-sans text-[10px] font-medium uppercase tracking-[1.8px] text-body">
              Logged At
            </th>
            <th className="px-6 py-4 font-sans text-[10px] font-medium uppercase tracking-[1.8px] text-body">
              Consultation Notes
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-divider/70">
          {logs.map((log) => {
            const scheduled = new Date(log.scheduledFor);
            const badge = statusBadge[log.status];
            return (
              <tr key={log.id} className="hover:bg-cream/35 transition-colors">
                <td className="px-6 py-4 font-sans text-[14px] text-ink whitespace-nowrap">
                  <div className="font-medium">
                    {scheduled.toLocaleDateString([], {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                      timeZone: timezone,
                    })}
                  </div>
                  <div className="text-[12px] font-light text-muted">
                    {scheduled.toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                      timeZone: timezone,
                    })}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="font-serif text-[22px] font-normal leading-tight text-ink">
                    {log.medicationName}
                  </div>
                  <div className="font-sans text-[12px] font-light text-body">
                    {log.dosage}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`inline-block px-3 py-1 font-sans text-[10px] font-medium uppercase tracking-[1.5px] ${badge.className}`}
                  >
                    {badge.label}
                  </span>
                </td>
                <td className="px-6 py-4 font-sans text-[14px] font-light text-body whitespace-nowrap">
                  {log.takenAt
                    ? new Date(log.takenAt).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                        timeZone: timezone,
                      })
                    : '—'}
                </td>
                <td className="px-6 py-4 font-sans text-[14px] font-light text-body max-w-[300px]">
                  {log.notes || '—'}
                </td>
              </tr>
            );
          })}
          {logs.length === 0 && (
            <tr>
              <td
                colSpan={5}
                className="px-6 py-12 text-center font-sans text-[15px] font-light text-muted"
              >
                No dose logs match the selected filter.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
