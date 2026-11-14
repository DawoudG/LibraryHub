import mongoose from "mongoose";

const BookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: "Title is required",
      trim: true,
    },
    author: {
      type: String,
      required: "Author is required",
      trim: true,
    },
    category: {
      type: String,
      required: "Category is required",
      trim: true,
    },
    isbn: {
      type: String,
      required: "ISBN is required",
      unique: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ["Available", "Borrowed"],
      default: "Available",
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Book", BookSchema);