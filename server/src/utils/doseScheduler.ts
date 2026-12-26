import { Types } from "mongoose";
import { Medication } from "../models/Medication";
import { MedicationSchedule } from "../models/MedicationSchedule";
import { DoseLog } from "../models/DoseLog";
import {
  GRACE_PERIOD_MS,
  getLocalDayBoundsUtc,
  localDateTimeToUtc,
} from "./timezone";

/**
 * Transitions any PENDING dose logs older than scheduledFor + 2h to MISSED.
 */
export async function markOverdueDosesAsMissed(
  userId: string
): Promise<number> {
  const cutoff = new Date(Date.now() - GRACE_PERIOD_MS);
  const result = await DoseLog.updateMany(
    {
      userId: new Types.ObjectId(userId),
      status: "PENDING",
      scheduledFor: { $lt: cutoff },
    },
    {
      $set: {
        status: "MISSED",
      },
    }
  );
  return result.modifiedCount;
}

/**
 * Ensures PENDING dose logs exist for all active medications scheduled
 * for the patient's current local day, then sweeps overdue doses to MISSED.
 */
export async function syncUserDoseLogsForDate(
  userId: string,
  timezone: string,
  referenceDate: Date = new Date()
): Promise<{ created: number; markedMissed: number; dayStart: Date; dayEnd: Date }> {
  const userObjectId = new Types.ObjectId(userId);
  const { start, end, parts } = getLocalDayBoundsUtc(referenceDate, timezone);

  // 1. Find active medications valid for this local day
  const activeMedications = await Medication.find({
    userId: userObjectId,
    isActive: true,
    startDate: { $lt: end },
    $or: [{ endDate: { $exists: false } }, { endDate: null }, { endDate: { $gte: start } }],
  }).select("_id");

  let created = 0;

  if (activeMedications.length > 0) {
    const medIds = activeMedications.map((m) => m._id);

    // 2. Find schedules matching today's local weekday (1 = Mon .. 7 = Sun)
    const schedules = await MedicationSchedule.find({
      medicationId: { $in: medIds },
      daysOfWeek: parts.weekday,
    });

    if (schedules.length > 0) {
      const existingLogs = await DoseLog.find({
        userId: userObjectId,
        scheduledFor: { $gte: start, $lt: end },
      }).select("scheduleId scheduledFor");

      const existingKeys = new Set(
        existingLogs.map(
          (l) => `${l.scheduleId.toString()}_${l.scheduledFor.getTime()}`
        )
      );

      const newLogs = [];
      for (const sch of schedules) {
        const [hourStr = "0", minStr = "0"] = sch.reminderTime.split(":");
        const scheduledFor = localDateTimeToUtc(
          parts.year,
          parts.month,
          parts.day,
          Number(hourStr),
          Number(minStr),
          timezone
        );
        const key = `${sch._id.toString()}_${scheduledFor.getTime()}`;

        if (!existingKeys.has(key)) {
          newLogs.push({
            userId: userObjectId,
            medicationId: sch.medicationId,
            scheduleId: sch._id,
            scheduledFor,
            status: "PENDING" as const,
          });
        }
      }

      if (newLogs.length > 0) {
        await DoseLog.insertMany(newLogs);
        created = newLogs.length;
      }
    }
  }

  // 3. Sweep overdue PENDING doses to MISSED
  const markedMissed = await markOverdueDosesAsMissed(userId);

  return { created, markedMissed, dayStart: start, dayEnd: end };
}
