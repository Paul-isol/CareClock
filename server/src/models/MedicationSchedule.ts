import { Schema, model, Types } from "mongoose";

export interface IMedicationSchedule {
  medicationId: Types.ObjectId;
  reminderTime: string; // 24-hour HH:mm format, e.g. '08:00'
  daysOfWeek: number[]; // 1 (Monday) - 7 (Sunday)
}

const REMINDER_TIME_REGEX = /^([01]\d|2[0-3]):([0-5]\d)$/;

const medicationScheduleSchema = new Schema<IMedicationSchedule>(
  {
    medicationId: {
      type: Schema.Types.ObjectId,
      ref: "Medication",
      required: [true, "Medication ID is required"],
      index: true,
    },
    reminderTime: {
      type: String,
      required: [true, "Reminder time is required"],
      trim: true,
      match: [
        REMINDER_TIME_REGEX,
        "Reminder time must be in 24-hour HH:mm format (e.g. '08:00')",
      ],
    },
    daysOfWeek: {
      type: [Number],
      required: [true, "Days of week are required"],
      validate: {
        validator: (days: number[]) =>
          Array.isArray(days) &&
          days.length > 0 &&
          days.every((day) => Number.isInteger(day) && day >= 1 && day <= 7),
        message: "daysOfWeek must contain at least one integer from 1 to 7",
      },
    },
  },
  {
    collection: "medication_schedules",
  }
);

export const MedicationSchedule = model<IMedicationSchedule>(
  "MedicationSchedule",
  medicationScheduleSchema
);
