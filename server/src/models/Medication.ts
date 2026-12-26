import { Schema, model, Types } from "mongoose";

export interface IMedication {
  userId: Types.ObjectId;
  name: string;
  dosage: string;
  instructions?: string | undefined;
  startDate: Date;
  endDate?: Date | undefined;
  isActive: boolean;
}

const medicationSchema = new Schema<IMedication>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User ID is required"],
      index: true,
    },
    name: {
      type: String,
      required: [true, "Medication name is required"],
      trim: true,
    },
    dosage: {
      type: String,
      required: [true, "Dosage is required"],
      trim: true,
    },
    instructions: {
      type: String,
      trim: true,
    },
    startDate: {
      type: Date,
      required: [true, "Start date is required"],
    },
    endDate: {
      type: Date,
    },
    // Always archive medications by setting isActive: false instead of hard deleting
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    collection: "medications",
  }
);

medicationSchema.index({ userId: 1, isActive: 1 });

export const Medication = model<IMedication>("Medication", medicationSchema);
