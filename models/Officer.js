import mongoose from "mongoose";

const officerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  rank: {
    type: String,
    required: true,
    enum: [
      "Midshipman",
      "Sub-Lieutenant",
      "Lieutenant",
      "Lieutenant Commander",
      "Commander",
      "Captain",
      "Commodore",
      "Rear Admiral",
      "Vice Admiral",
      "Admiral"
    ]
  },
  serviceNumber: { type: String, unique: true, required: true },
  dateOfBirth: { type: Date, required: true }, 
  dateOfCommission: { type: Date },
  image: {
    type: String, // URL of uploaded image
    required: false, // optional, set to true if image is mandatory
    default: "https://i.postimg.cc/tRFPMktf/6571ad158a387-1.jpg", // placeholder image
  }
});

export default mongoose.model("Officer", officerSchema);