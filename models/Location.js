import mongoose from "mongoose";

// Command–State relationships
const COMMAND_STATES = {
  "Eastern Naval Command (ENC)": [
    "Cross River",
    "Akwa Ibom",
    "Rivers",
    "Bayelsa",
    "Abia",
    "Imo"
  ],
  "Western Naval Command (WNC)": [
    "Lagos",
    "Ogun",
    "Ondo",
    "Edo",
    "Delta"
  ],
  "Central Naval Command (CNC)": [
    "Bayelsa",
    "Delta",
    "Rivers",
    "Edo"
  ],
  "Naval Training Command (NAVTRAC)": [
    "Lagos",
    "Rivers (Port Harcourt)",
    "Ondo (Okitipupa)",
    "Kaduna (Jaji)"
  ],
  "Naval Doctrine Command (NAVDOC)": ["Rivers"],
  "Logistics Command (LOG COMD)": ["Delta", "Lagos", "Rivers"],
  "Naval Headquarters (NHQ)": ["Abuja"]
};

// ✅ Location Schema
const locationSchema = new mongoose.Schema(
  {
    command: {
      type: String,
      required: true,
      enum: Object.keys(COMMAND_STATES)
    },
    state: {
      type: String,
      required: true,
      validate: {
        validator: function (value) {
          const validStates = COMMAND_STATES[this.command];
          if (!validStates) return false;
          return validStates.includes(value);
        },
        message: props =>
          `Invalid state for ${props.value}. Choose a state under the selected command.`
      }
    },
    unit: {
      type: String,
      required: true
    },
  },
  { timestamps: true }
);

export default mongoose.model("Location", locationSchema);