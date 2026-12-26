import { api } from './axios';
import type { Medication, MedicationSchedule } from '../types/medication';

interface ServerSchedule {
  _id: string;
  medicationId: string;
  reminderTime: string;
  daysOfWeek: number[];
}

interface ServerMedication {
  _id: string;
  userId: string;
  name: string;
  dosage: string;
  instructions?: string;
  startDate: string;
  endDate?: string | null;
  isActive: boolean;
  schedules?: ServerSchedule[];
}

function mapSchedule(s: ServerSchedule): MedicationSchedule {
  return {
    id: s._id,
    medicationId: s.medicationId,
    reminderTime: s.reminderTime,
    daysOfWeek: s.daysOfWeek,
  };
}

function mapMedication(m: ServerMedication): Medication {
  return {
    id: m._id,
    userId: m.userId,
    name: m.name,
    dosage: m.dosage,
    instructions: m.instructions ?? '',
    startDate: m.startDate.slice(0, 10),
    endDate: m.endDate ? m.endDate.slice(0, 10) : null,
    isActive: m.isActive,
    schedules: (m.schedules ?? []).map(mapSchedule),
  };
}

export interface SaveMedicationPayload {
  name: string;
  dosage: string;
  instructions: string;
  startDate?: string;
  schedules: Array<{
    reminderTime: string;
    daysOfWeek: number[];
  }>;
}

export async function fetchMedications(active?: boolean): Promise<Medication[]> {
  const params = active === undefined ? undefined : { active: String(active) };
  const { data } = await api.get<{
    success: boolean;
    medications: ServerMedication[];
  }>('/medications', { params });
  return data.medications.map(mapMedication);
}

export async function createMedication(
  payload: SaveMedicationPayload,
): Promise<Medication> {
  const { data } = await api.post<{
    success: boolean;
    medication: ServerMedication;
  }>('/medications', payload);
  return mapMedication(data.medication);
}

export async function updateMedication(
  id: string,
  payload: SaveMedicationPayload,
): Promise<Medication> {
  const { data } = await api.put<{
    success: boolean;
    medication: ServerMedication;
  }>(`/medications/${id}`, payload);
  return mapMedication(data.medication);
}

export async function archiveMedication(id: string): Promise<void> {
  await api.patch(`/medications/${id}/archive`);
}

export async function restoreMedication(id: string): Promise<void> {
  await api.patch(`/medications/${id}/restore`);
}
