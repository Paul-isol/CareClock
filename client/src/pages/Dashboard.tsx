import { useCallback, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { Plus } from 'lucide-react';
import { DoseAlertBanner } from '../components/alerts/DoseAlertBanner';
import { MedicationCard } from '../components/dashboard/MedicationCard';
import {
  MedicationModal,
  type MedicationFormValues,
} from '../components/dashboard/MedicationModal';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import {
  archiveMedication,
  createMedication,
  fetchMedications,
  restoreMedication,
  updateMedication,
} from '../api/medicationApi';
import { fetchTodayAlerts, updateDoseLogStatus } from '../api/doseLogApi';
import { getApiErrorMessage } from '../api/axios';
import type { DoseLog, Medication } from '../types/medication';

export function Dashboard() {
  const { user } = useAuth();
  const timezone = user?.timezone ?? 'UTC';

  const [medications, setMedications] = useState<Medication[]>([]);
  const [alerts, setAlerts] = useState<DoseLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'active' | 'archived'>('active');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingMed, setEditingMed] = useState<Medication | null>(null);

  const loadDashboard = useCallback(async () => {
    try {
      const [meds, today] = await Promise.all([
        fetchMedications(),
        fetchTodayAlerts(),
      ]);
      setMedications(meds);
      setAlerts(today.alerts);
    } catch (error) {
      toast.error(getApiErrorMessage(error, 'Failed to load dashboard data.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadDashboard();
  }, [loadDashboard]);

  const pendingDose = alerts[0] ?? null;

  const filteredMedications = useMemo(
    () =>
      medications.filter((m) =>
        filter === 'active' ? m.isActive : !m.isActive,
      ),
    [medications, filter],
  );

  const activeCount = medications.filter((m) => m.isActive).length;
  const archivedCount = medications.filter((m) => !m.isActive).length;

  const handleLogDose = async (logId: string, status: 'TAKEN' | 'SKIPPED') => {
    try {
      await updateDoseLogStatus(logId, status);
      toast.success(
        status === 'TAKEN'
          ? 'Dose marked as Taken.'
          : 'Dose marked as Skipped.',
      );
      await loadDashboard();
    } catch (error) {
      toast.error(getApiErrorMessage(error, 'Failed to update dose status.'));
    }
  };

  const handleOpenAdd = () => {
    setEditingMed(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (med: Medication) => {
    setEditingMed(med);
    setModalOpen(true);
  };

  const handleSaveMedication = async (values: MedicationFormValues) => {
    try {
      const payload = {
        name: values.name,
        dosage: values.dosage,
        instructions: values.instructions,
        schedules: [
          {
            reminderTime: values.reminderTime,
            daysOfWeek: values.daysOfWeek,
          },
          ...(editingMed ? editingMed.schedules.slice(1).map((s) => ({
            reminderTime: s.reminderTime,
            daysOfWeek: s.daysOfWeek,
          })) : []),
        ],
      };

      if (editingMed) {
        await updateMedication(editingMed.id, payload);
        toast.success(`${values.name} updated.`);
      } else {
        await createMedication(payload);
        toast.success(`${values.name} added to your schedule.`);
      }

      setModalOpen(false);
      setEditingMed(null);
      await loadDashboard();
    } catch (error) {
      toast.error(getApiErrorMessage(error, 'Failed to save medication.'));
    }
  };

  // Safe archiving only — never hard delete per AGENTS.md
  const handleToggleArchive = async (medicationId: string) => {
    const target = medications.find((m) => m.id === medicationId);
    if (!target) return;

    try {
      if (target.isActive) {
        await archiveMedication(medicationId);
        toast.success(
          `${target.name} archived. Historical dose logs preserved.`,
        );
      } else {
        await restoreMedication(medicationId);
        toast.success(`${target.name} restored to active medications.`);
      }
      await loadDashboard();
    } catch (error) {
      toast.error(getApiErrorMessage(error, 'Failed to update medication.'));
    }
  };

  return (
    <div className="w-full bg-white pb-[90px]">
      {/* Page Header Band */}
      <section className="w-full bg-cream px-6 md:px-[50px] py-14 border-b border-divider/70">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-3">
            <span className="font-sans text-[10px] uppercase tracking-[2px] text-body">
              Patient Dashboard · {user?.fullName ?? 'Patient'} ({timezone})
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
          timezone={timezone}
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
        {loading ? (
          <p className="py-10 font-sans text-[15px] font-light text-muted">
            Loading your medication schedule…
          </p>
        ) : filteredMedications.length === 0 ? (
          <div className="border border-divider bg-cream/40 px-6 py-12 text-center">
            <p className="font-serif text-[28px] font-light text-ink">
              No {filter} medications yet
            </p>
            <p className="mt-2 font-sans text-[15px] font-light text-body">
              {filter === 'active'
                ? 'Click "Add Medication" to create your first daily prescription.'
                : 'Archived prescriptions will appear here while keeping their dose logs intact.'}
            </p>
          </div>
        ) : (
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
        )}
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
