import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

// 1. Environment Variable Security Guard
if (!process.env.MONGODB_URI) {
  throw new Error("MONGODB_URI missing");
}

const app = express();
app.use(cors());
app.use(express.json());

// Schema & Models
const profileSchema = new mongoose.Schema({
  name: { type: String, required: true },
  bio: String,
  tag: String,
});
const Profile = mongoose.model("Profile", profileSchema);

const swipeSchema = new mongoose.Schema({
  profileId: { type: String, required: true },
  profileName: String,
  type: { type: String, enum: ["LIKE", "NOPE", "SUPER_LIKE"], required: true },
  createdAt: { type: Date, default: Date.now },
});
const Swipe = mongoose.model("Swipe", swipeSchema);

// 2. Modern Connection Syntax (Zero Deprecated Flags in Mongoose 8)
await mongoose.connect(process.env.MONGODB_URI);
console.log("Connected to MongoDB");

// 3. Async/Await GET Endpoint (Optimized read via .lean())
app.get("/api/profiles", async (req, res) => {
  try {
    const profiles = await Profile.find().lean();
    res.json(profiles);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4. Async/Await POST Endpoint with Try/Catch Block
app.post("/api/swipe", async (req, res) => {
  try {
    const record = await Swipe.create(req.body);
    res.status(201).json(record);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
