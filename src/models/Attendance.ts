
import schema, { Schema, InferSchemaType } from "mongoose";

export const AttendanceSchema = new Schema(
  {
    userId: {
      type: schema.Types.ObjectId,
      ref: "Users",
      required: true,
    },
    status: {
      type: String,
      enum: ["present", "absent", "late"],
    },
    date: {
      type: Date,
      default: Date.now,
    },
   
  },
  { timestamps: true }
);
export const AttendanceModal = schema.model("Attendances", AttendanceSchema);
