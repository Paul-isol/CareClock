import { api } from './axios';
import type { DoseLog, DoseStatus } from '../types/medication';

interface PopulatedMedication {
  _id: string;
  name: string;
  dosage: string;
  instructions?: string;
  isActive: boolean;
}

interface PopulatedSchedule {
  _id: string;
  reminderTime: string;
  daysOfWeek: number[];
}

interface ServerDoseLog {
  _id: string;
  userId: string;
  medicationId: PopulatedMedication | string;
  scheduleId: PopulatedSchedule | string;
  scheduledFor: string;
  status: DoseStatus;
  takenAt?: string | null;
  notes?: string | null;
}

export interface AdherenceSummary {
  total: number;
  taken: number;
  missed: number;
  skipped: number;
  pending: number;
  adherenceRate: number;
}

function mapDoseLog(l: ServerDoseLog): DoseLog {
  const medObj =
    typeof l.medicationId === 'object' && l.medicationId !== null
      ? l.medicationId
      : null;
  const schId =
    typeof l.scheduleId === 'object' && l.scheduleId !== null
      ? l.scheduleId._id
      : String(l.scheduleId);

  return {
    id: l._id,
    userId: l.userId,
    medicationId: medObj ? medObj._id : String(l.medicationId),
    medicationName: medObj?.name ?? 'Medication',
    dosage: medObj?.dosage ?? '',
    scheduleId: schId,
    scheduledFor: l.scheduledFor,
    status: l.status,
    takenAt: l.takenAt ?? null,
    notes: l.notes ?? medObj?.instructions ?? null,
  };
}

export async function fetchTodayAlerts(): Promise<{
  timezone: string;
  pendingCount: number;
  alerts: DoseLog[];
  todayLogs: DoseLog[];
}> {
  const { data } = await api.get<{
    success: boolean;
    timezone: string;
    pendingCount: number;
    alerts: ServerDoseLog[];
    todayLogs: ServerDoseLog[];
  }>('/dose-logs/today');

  return {
    timezone: data.timezone,
    pendingCount: data.pendingCount,
    alerts: data.alerts.map(mapDoseLog),
    todayLogs: data.todayLogs.map(mapDoseLog),
  };
}

export async function fetchDoseLogs(status?: 'ALL' | DoseStatus): Promise<{
  timezone: string;
  summary: AdherenceSummary;
  logs: DoseLog[];
}> {
  const params =
    status && status !== 'ALL' ? { status } : undefined;
  const { data } = await api.get<{
    success: boolean;
    timezone: string;
    summary: AdherenceSummary;
    logs: ServerDoseLog[];
  }>('/dose-logs', { params });

  return {
    timezone: data.timezone,
    summary: data.summary,
    logs: data.logs.map(mapDoseLog),
  };
}

export async function updateDoseLogStatus(
  id: string,
  status: 'TAKEN' | 'SKIPPED' | 'MISSED',
  notes?: string,
): Promise<DoseLog> {
  const { data } = await api.patch<{
    success: boolean;
    doseLog: ServerDoseLog;
  }>(`/dose-logs/${id}`, notes !== undefined ? { status, notes } : { status });

  return mapDoseLog(data.doseLog);
}
