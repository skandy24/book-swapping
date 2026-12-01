import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  author: { type: String, required: true, trim: true },
  genre: { type: String, default: "Other" },
  condition: { type: String, enum: ["Like New", "Good", "Fair"], default: "Good" },
  description: { type: String, default: "" },
  imageUrl: { type: String, default: "" },
  location: { type: String, default: "" },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  available: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model("Book", bookSchema);
