import mongoose from "mongoose";

export const STATUSES = ["To Do", "In Progress", "Done"];

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Task title is required"],
      trim: true,
      maxLength: 120,
    },
    description: { type: String, trim: true, maxLength: 1000, default: "" },
    status: {
      type: String,
      enum: { values: STATUSES, message: "Invalid status" },
      default: "To Do",
    },
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: true,
      index: true,
    },
  },
  { timestamps: true },
);

const Tasks = mongoose.model("Task", taskSchema);

export default Tasks;
