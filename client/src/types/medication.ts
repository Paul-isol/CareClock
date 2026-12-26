export type DoseStatus = 'PENDING' | 'TAKEN' | 'MISSED' | 'SKIPPED';

export interface MedicationSchedule {
  id: string;
  medicationId: string;
  reminderTime: string; // HH:mm in patient's local timezone
  daysOfWeek: number[]; // 1 = Mon ... 7 = Sun (matches server schema)
}

export interface Medication {
  id: string;
  userId: string;
  name: string;
  dosage: string;
  instructions: string;
  startDate: string; // YYYY-MM-DD
  endDate: string | null;
  isActive: boolean;
  schedules: MedicationSchedule[];
}

export interface DoseLog {
  id: string;
  userId: string;
  medicationId: string;
  medicationName: string;
  dosage: string;
  scheduleId: string;
  scheduledFor: string; // ISO string
  status: DoseStatus;
  takenAt: string | null;
  notes: string | null;
}

export interface PatientProfile {
  fullName: string;
  email: string;
  timezone: string;
}
