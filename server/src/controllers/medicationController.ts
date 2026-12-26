import type { NextFunction, Response } from "express";
import { Types, type HydratedDocument } from "mongoose";
import { Medication } from "../models/Medication";
import {
  MedicationSchedule,
  type IMedicationSchedule,
} from "../models/MedicationSchedule";
import type { AuthRequest } from "../middlewares/authMiddleware";

interface ScheduleInput {
  reminderTime: string;
  daysOfWeek: number[];
}

export const getMedications = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: "Not authorized" });
      return;
    }

    const activeQuery = req.query.active as string | undefined;
    const filter: Record<string, unknown> = {
      userId: new Types.ObjectId(req.user.id),
    };

    if (activeQuery === "true") {
      filter.isActive = true;
    } else if (activeQuery === "false") {
      filter.isActive = false;
    }

    const medications = await Medication.find(filter).sort({
      isActive: -1,
      name: 1,
    });

    const medIds = medications.map((m) => m._id);
    const schedules = await MedicationSchedule.find({
      medicationId: { $in: medIds },
    });

    const schedulesByMed = new Map<string, typeof schedules>();
    for (const sch of schedules) {
      const key = sch.medicationId.toString();
      const list = schedulesByMed.get(key) ?? [];
      list.push(sch);
      schedulesByMed.set(key, list);
    }

    const data = medications.map((med) => ({
      ...med.toObject(),
      schedules: schedulesByMed.get(med._id.toString()) ?? [],
    }));

    res.status(200).json({
      success: true,
      count: data.length,
      medications: data,
    });
  } catch (error) {
    next(error);
  }
};

export const getMedicationById = async (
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
      res.status(400).json({ success: false, message: "Invalid medication ID" });
      return;
    }

    const medication = await Medication.findOne({
      _id: id,
      userId: req.user.id,
    });

    if (!medication) {
      res.status(404).json({ success: false, message: "Medication not found" });
      return;
    }

    const schedules = await MedicationSchedule.find({
      medicationId: medication._id,
    });

    res.status(200).json({
      success: true,
      medication: {
        ...medication.toObject(),
        schedules,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const createMedication = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: "Not authorized" });
      return;
    }

    const { name, dosage, instructions, startDate, endDate, schedules } =
      req.body as {
        name?: string;
        dosage?: string;
        instructions?: string;
        startDate?: string;
        endDate?: string | null;
        schedules?: ScheduleInput[];
      };

    if (!name?.trim() || !dosage?.trim()) {
      res.status(400).json({
        success: false,
        message: "Medication name and dosage are required",
      });
      return;
    }

    const parsedStart = startDate ? new Date(startDate) : new Date();
    if (Number.isNaN(parsedStart.getTime())) {
      res.status(400).json({ success: false, message: "Invalid startDate" });
      return;
    }

    const parsedEnd = endDate ? new Date(endDate) : undefined;
    if (parsedEnd && Number.isNaN(parsedEnd.getTime())) {
      res.status(400).json({ success: false, message: "Invalid endDate" });
      return;
    }

    if (parsedEnd && parsedEnd < parsedStart) {
      res.status(400).json({
        success: false,
        message: "endDate cannot be earlier than startDate",
      });
      return;
    }

    const medication = await Medication.create({
      userId: new Types.ObjectId(req.user.id),
      name: name.trim(),
      dosage: dosage.trim(),
      instructions: instructions?.trim(),
      startDate: parsedStart,
      endDate: parsedEnd,
      isActive: true,
    });

    let createdSchedules: HydratedDocument<IMedicationSchedule>[] = [];
    if (Array.isArray(schedules) && schedules.length > 0) {
      try {
        createdSchedules = await MedicationSchedule.insertMany(
          schedules.map((sch) => ({
            medicationId: medication._id,
            reminderTime: sch.reminderTime,
            daysOfWeek: sch.daysOfWeek,
          })),
          { ordered: true }
        );
      } catch (scheduleError) {
        // Avoid leaving an orphan medication if schedule validation fails
        await Medication.findByIdAndDelete(medication._id);
        throw scheduleError;
      }
    }

    res.status(201).json({
      success: true,
      medication: {
        ...medication.toObject(),
        schedules: createdSchedules,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const updateMedication = async (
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
      res.status(400).json({ success: false, message: "Invalid medication ID" });
      return;
    }

    const medication = await Medication.findOne({
      _id: id,
      userId: req.user.id,
    });

    if (!medication) {
      res.status(404).json({ success: false, message: "Medication not found" });
      return;
    }

    const { name, dosage, instructions, startDate, endDate, schedules } =
      req.body as {
        name?: string;
        dosage?: string;
        instructions?: string;
        startDate?: string;
        endDate?: string | null;
        schedules?: ScheduleInput[];
      };

    if (name !== undefined) medication.name = name.trim();
    if (dosage !== undefined) medication.dosage = dosage.trim();
    if (instructions !== undefined) medication.instructions = instructions.trim();

    if (startDate !== undefined) {
      const parsedStart = new Date(startDate);
      if (Number.isNaN(parsedStart.getTime())) {
        res.status(400).json({ success: false, message: "Invalid startDate" });
        return;
      }
      medication.startDate = parsedStart;
    }

    if (endDate === null) {
      medication.endDate = undefined;
    } else if (endDate !== undefined) {
      const parsedEnd = new Date(endDate);
      if (Number.isNaN(parsedEnd.getTime())) {
        res.status(400).json({ success: false, message: "Invalid endDate" });
        return;
      }
      medication.endDate = parsedEnd;
    }

    if (medication.endDate && medication.endDate < medication.startDate) {
      res.status(400).json({
        success: false,
        message: "endDate cannot be earlier than startDate",
      });
      return;
    }

    await medication.save();

    if (Array.isArray(schedules)) {
      // Validate candidate schedules before replacing existing ones
      const docs = schedules.map(
        (sch) =>
          new MedicationSchedule({
            medicationId: medication._id,
            reminderTime: sch.reminderTime,
            daysOfWeek: sch.daysOfWeek,
          })
      );
      for (const doc of docs) {
        await doc.validate();
      }
      await MedicationSchedule.deleteMany({ medicationId: medication._id });
      if (docs.length > 0) {
        await MedicationSchedule.insertMany(docs);
      }
    }

    const updatedSchedules = await MedicationSchedule.find({
      medicationId: medication._id,
    });

    res.status(200).json({
      success: true,
      medication: {
        ...medication.toObject(),
        schedules: updatedSchedules,
      },
    });
  } catch (error) {
    next(error);
  }
};

// No hard deletes on medications — archive by setting isActive: false (AGENTS.md)
export const archiveMedication = async (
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
      res.status(400).json({ success: false, message: "Invalid medication ID" });
      return;
    }

    const medication = await Medication.findOneAndUpdate(
      { _id: id, userId: req.user.id },
      { $set: { isActive: false } },
      { new: true }
    );

    if (!medication) {
      res.status(404).json({ success: false, message: "Medication not found" });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Medication archived. Historical dose logs preserved.",
      medication,
    });
  } catch (error) {
    next(error);
  }
};

export const restoreMedication = async (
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
      res.status(400).json({ success: false, message: "Invalid medication ID" });
      return;
    }

    const medication = await Medication.findOneAndUpdate(
      { _id: id, userId: req.user.id },
      { $set: { isActive: true } },
      { new: true }
    );

    if (!medication) {
      res.status(404).json({ success: false, message: "Medication not found" });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Medication restored to active schedule.",
      medication,
    });
  } catch (error) {
    next(error);
  }
};
