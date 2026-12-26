import { Schema, model, Types } from "mongoose";

export const DOSE_STATUSES = [
  "PENDING",
  "TAKEN",
  "MISSED",
  "SKIPPED",
] as const;

export type DoseStatus = (typeof DOSE_STATUSES)[number];

export interface IDoseLog {
  userId: Types.ObjectId;
  medicationId: Types.ObjectId;
  scheduleId: Types.ObjectId;
  scheduledFor: Date;
  status: DoseStatus;
  takenAt?: Date | undefined;
  notes?: string | undefined;
}

const doseLogSchema = new Schema<IDoseLog>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User ID is required"],
    },
    medicationId: {
      type: Schema.Types.ObjectId,
      ref: "Medication",
      required: [true, "Medication ID is required"],
    },
    scheduleId: {
      type: Schema.Types.ObjectId,
      ref: "MedicationSchedule",
      required: [true, "Schedule ID is required"],
    },
    scheduledFor: {
      type: Date,
      required: [true, "Scheduled timestamp is required"],
    },
    status: {
      type: String,
      enum: {
        values: DOSE_STATUSES,
        message: "Status must be one of PENDING, TAKEN, MISSED, or SKIPPED",
      },
      default: "PENDING",
      required: true,
    },
    takenAt: {
      type: Date,
    },
    notes: {
      type: String,
      trim: true,
    },
  },
  {
    collection: "dose_logs",
  }
);

// Compound index for fast history and adherence report queries (AGENTS.md)
doseLogSchema.index({ userId: 1, scheduledFor: -1 });

export const DoseLog = model<IDoseLog>("DoseLog", doseLogSchema);
