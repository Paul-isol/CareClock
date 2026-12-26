import type { NextFunction, Response } from "express";
import { Types } from "mongoose";
import {
  DOSE_STATUSES,
  DoseLog,
  type DoseStatus,
} from "../models/DoseLog";
import type { AuthRequest } from "../middlewares/authMiddleware";
import {
  markOverdueDosesAsMissed,
  syncUserDoseLogsForDate,
} from "../utils/doseScheduler";

export const getTodayAlerts = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: "Not authorized" });
      return;
    }

    const { dayStart, dayEnd, markedMissed } = await syncUserDoseLogsForDate(
      req.user.id,
      req.user.timezone
    );

    const logs = await DoseLog.find({
      userId: new Types.ObjectId(req.user.id),
      scheduledFor: { $gte: dayStart, $lt: dayEnd },
    })
      .sort({ scheduledFor: 1 })
      .populate("medicationId", "name dosage instructions isActive")
      .populate("scheduleId", "reminderTime daysOfWeek");

    const pendingAlerts = logs.filter((log) => log.status === "PENDING");

    res.status(200).json({
      success: true,
      timezone: req.user.timezone,
      markedMissed,
      pendingCount: pendingAlerts.length,
      alerts: pendingAlerts,
      todayLogs: logs,
    });
  } catch (error) {
    next(error);
  }
};

export const getDoseLogs = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: "Not authorized" });
      return;
    }

    // Ensure overdue PENDING doses reflect MISSED status before reporting
    await markOverdueDosesAsMissed(req.user.id);

    const { status, medicationId, from, to, limit } = req.query as {
      status?: string;
      medicationId?: string;
      from?: string;
      to?: string;
      limit?: string;
    };

    const filter: Record<string, unknown> = {
      userId: new Types.ObjectId(req.user.id),
    };

    if (status) {
      const upper = status.toUpperCase() as DoseStatus;
      if (!DOSE_STATUSES.includes(upper)) {
        res.status(400).json({
          success: false,
          message: `Invalid status. Allowed: ${DOSE_STATUSES.join(", ")}`,
        });
        return;
      }
      filter.status = upper;
    }

    if (medicationId) {
      if (!Types.ObjectId.isValid(medicationId)) {
        res
          .status(400)
          .json({ success: false, message: "Invalid medicationId" });
        return;
      }
      filter.medicationId = new Types.ObjectId(medicationId);
    }

    if (from || to) {
      const range: Record<string, Date> = {};
      if (from) {
        const fromDate = new Date(from);
        if (Number.isNaN(fromDate.getTime())) {
          res.status(400).json({ success: false, message: "Invalid from date" });
          return;
        }
        range.$gte = fromDate;
      }
      if (to) {
        const toDate = new Date(to);
        if (Number.isNaN(toDate.getTime())) {
          res.status(400).json({ success: false, message: "Invalid to date" });
          return;
        }
        range.$lte = toDate;
      }
      filter.scheduledFor = range;
    }

    const parsedLimit = Math.min(Math.max(Number(limit) || 100, 1), 500);

    // Uses compound index { userId: 1, scheduledFor: -1 }
    const logs = await DoseLog.find(filter)
      .sort({ scheduledFor: -1 })
      .limit(parsedLimit)
      .populate("medicationId", "name dosage instructions isActive")
      .populate("scheduleId", "reminderTime daysOfWeek");

    const taken = logs.filter((l) => l.status === "TAKEN").length;
    const missed = logs.filter((l) => l.status === "MISSED").length;
    const skipped = logs.filter((l) => l.status === "SKIPPED").length;
    const pending = logs.filter((l) => l.status === "PENDING").length;
    const completed = taken + missed;
    const adherenceRate =
      completed > 0 ? Math.round((taken / completed) * 100) : 0;

    res.status(200).json({
      success: true,
      timezone: req.user.timezone,
      summary: {
        total: logs.length,
        taken,
        missed,
        skipped,
        pending,
        adherenceRate,
      },
      logs,
    });
  } catch (error) {
    next(error);
  }
};

export const logDoseStatus = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: "Not authorized" });
      return;
    }

    const id = String(req.params.id);
    if (!Types.ObjectId.isValid(id)) {
      res.status(400).json({ success: false, message: "Invalid dose log ID" });
      return;
    }

    const { status, notes } = req.body as {
      status?: string;
      notes?: string;
    };

    const normalized = status?.toUpperCase() as DoseStatus | undefined;
    if (!normalized || !["TAKEN", "SKIPPED", "MISSED"].includes(normalized)) {
      res.status(400).json({
        success: false,
        message: "Status must be one of TAKEN, SKIPPED, or MISSED",
      });
      return;
    }

    const doseLog = await DoseLog.findOne({
      _id: id,
      userId: req.user.id,
    });

    if (!doseLog) {
      res.status(404).json({ success: false, message: "Dose log not found" });
      return;
    }

    doseLog.status = normalized;
    doseLog.takenAt = normalized === "TAKEN" ? new Date() : undefined;
    if (notes !== undefined) {
      doseLog.notes = notes.trim();
    }

    await doseLog.save();

    const populated = await DoseLog.findById(doseLog._id)
      .populate("medicationId", "name dosage instructions isActive")
      .populate("scheduleId", "reminderTime daysOfWeek");

    res.status(200).json({
      success: true,
      doseLog: populated,
    });
  } catch (error) {
    next(error);
  }
};

export const syncMissedDoses = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: "Not authorized" });
      return;
    }

    const result = await syncUserDoseLogsForDate(
      req.user.id,
      req.user.timezone
    );

    res.status(200).json({
      success: true,
      created: result.created,
      markedMissed: result.markedMissed,
    });
  } catch (error) {
    next(error);
  }
};
