import { useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { Plus } from 'lucide-react';
import { DoseAlertBanner } from '../components/alerts/DoseAlertBanner';
import { MedicationCard } from '../components/dashboard/MedicationCard';
import {
  MedicationModal,
  type MedicationFormValues,
} from '../components/dashboard/MedicationModal';
import { Button } from '../components/ui/Button';
import {
  INITIAL_DOSE_LOGS,
  INITIAL_MEDICATIONS,
  INITIAL_PROFILE,
} from '../data/mockMedications';
import type { DoseLog, Medication } from '../types/medication';

export function Dashboard() {
  const [medications, setMedications] =
    useState<Medication[]>(INITIAL_MEDICATIONS);
  const [doseLogs, setDoseLogs] = useState<DoseLog[]>(INITIAL_DOSE_LOGS);
  const [filter, setFilter] = useState<'active' | 'archived'>('active');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingMed, setEditingMed] = useState<Medication | null>(null);

  const pendingDose = useMemo(
    () => doseLogs.find((log) => log.status === 'PENDING') ?? null,
    [doseLogs],
  );

  const filteredMedications = useMemo(
    () =>
      medications.filter((m) =>
        filter === 'active' ? m.isActive : !m.isActive,
      ),
    [medications, filter],
  );

  const activeCount = medications.filter((m) => m.isActive).length;
  const archivedCount = medications.filter((m) => !m.isActive).length;

  const handleLogDose = (logId: string, status: 'TAKEN' | 'SKIPPED') => {
    setDoseLogs((prev) =>
      prev.map((log) =>
        log.id === logId
          ? {
              ...log,
              status,
              takenAt: status === 'TAKEN' ? new Date().toISOString() : null,
            }
          : log,
      ),
    );
    toast.success(
      status === 'TAKEN'
        ? 'Dose marked as Taken.'
        : 'Dose marked as Skipped.',
    );
  };

  const handleOpenAdd = () => {
    setEditingMed(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (med: Medication) => {
    setEditingMed(med);
    setModalOpen(true);
  };

  const handleSaveMedication = (values: MedicationFormValues) => {
    if (editingMed) {
      setMedications((prev) =>
        prev.map((m) =>
          m.id === editingMed.id
            ? {
                ...m,
                name: values.name,
                dosage: values.dosage,
                instructions: values.instructions,
                schedules: [
                  {
                    id: m.schedules[0]?.id ?? `sch-${Date.now()}`,
                    medicationId: m.id,
                    reminderTime: values.reminderTime,
                    daysOfWeek: values.daysOfWeek,
                  },
                  ...m.schedules.slice(1),
                ],
              }
            : m,
        ),
      );
      toast.success(`${values.name} updated.`);
    } else {
      const id = `med-${Date.now()}`;
      const newMed: Medication = {
        id,
        userId: 'user-1',
        name: values.name,
        dosage: values.dosage,
        instructions: values.instructions,
        startDate: new Date().toISOString().slice(0, 10),
        endDate: null,
        isActive: true,
        schedules: [
          {
            id: `sch-${Date.now()}`,
            medicationId: id,
            reminderTime: values.reminderTime,
            daysOfWeek: values.daysOfWeek,
          },
        ],
      };
      setMedications((prev) => [newMed, ...prev]);
      toast.success(`${values.name} added to your schedule.`);
    }
    setModalOpen(false);
    setEditingMed(null);
  };

  // Safe archiving only — never hard delete per AGENTS.md
  const handleToggleArchive = (medicationId: string) => {
    const target = medications.find((m) => m.id === medicationId);
    if (!target) return;
    setMedications((prev) =>
      prev.map((m) =>
        m.id === medicationId ? { ...m, isActive: !m.isActive } : m,
      ),
    );
    toast.success(
      target.isActive
        ? `${target.name} archived. Historical dose logs preserved.`
        : `${target.name} restored to active medications.`,
    );
  };

  return (
    <div className="w-full bg-white pb-[90px]">
      {/* Page Header Band */}
      <section className="w-full bg-cream px-6 md:px-[50px] py-14 border-b border-divider/70">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-3">
            <span className="font-sans text-[10px] uppercase tracking-[2px] text-body">
              Patient Dashboard · {INITIAL_PROFILE.fullName} ({INITIAL_PROFILE.timezone})
            </span>
            <h1 className="font-serif text-[44px] md:text-[56px] font-light leading-none text-ink">
              Medication <span className="italic">Schedule</span>
            </h1>
            <p className="max-w-[540px] font-sans text-[16px] font-light leading-[24px] text-body">
              Review active prescriptions, log due doses with one click, and
              archive completed treatments without losing consultation history.
            </p>
          </div>
          <Button onClick={handleOpenAdd}>
            <Plus size={15} />
            Add Medication
          </Button>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto flex max-w-[1280px] flex-col gap-10 px-6 md:px-[50px] pt-12">
        {/* Live Reminder Alert UI */}
        <DoseAlertBanner
          pendingDose={pendingDose}
          timezone={INITIAL_PROFILE.timezone}
          onLogDose={handleLogDose}
        />

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-divider pb-4">
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setFilter('active')}
              className={`font-sans text-[12px] uppercase tracking-[1.4px] pb-2 border-b-2 transition-colors cursor-pointer ${
                filter === 'active'
                  ? 'border-ink text-ink font-medium'
                  : 'border-transparent text-muted hover:text-ink'
              }`}
            >
              Active ({activeCount})
            </button>
            <button
              type="button"
              onClick={() => setFilter('archived')}
              className={`font-sans text-[12px] uppercase tracking-[1.4px] pb-2 border-b-2 transition-colors cursor-pointer ${
                filter === 'archived'
                  ? 'border-ink text-ink font-medium'
                  : 'border-transparent text-muted hover:text-ink'
              }`}
            >
              Archived ({archivedCount})
            </button>
          </div>
          <p className="font-sans text-[13px] font-light text-muted">
            Medications are archived rather than deleted to preserve doctor records.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredMedications.map((med) => (
            <MedicationCard
              key={med.id}
              medication={med}
              onEdit={handleOpenEdit}
              onToggleArchive={handleToggleArchive}
            />
          ))}
        </div>
      </div>

      <MedicationModal
        isOpen={modalOpen}
        editingMedication={editingMed}
        onClose={() => {
          setModalOpen(false);
          setEditingMed(null);
        }}
        onSubmit={handleSaveMedication}
      />
    </div>
  );
}
