import mongoose from "mongoose";

// ✅ Define valid titles for each Branch
const BRANCH_TITLES = {
  "IT": [
    "Cyber Security",
    "Web Development",
    "Networking",
    "Database Administration",
    "Technical Support"
  ],
  "Operations": [
    "Commanding Officer",
    "Operations Officer",
    "Watchkeeping Officer"
  ],
  "Engineering": [
    "Chief Engineer",
    "Maintenance Officer",
    "Technical Officer"
  ],
  "Logistics": [
    "Supply Officer",
    "Transport Officer",
    "Welfare Officer"
  ],
  "Administration": [
    "Executive Officer",
    "Administrative Officer",
    "Personnel Officer"
  ],
  "Training": [
    "Instructor",
    "Training Officer",
    "Course Coordinator"
  ],
  "Medical": [
    "Medical Officer",
    "Nursing Officer",
    "Health and Safety Officer"
  ]
};

const branchSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      enum: Object.keys(BRANCH_TITLES)
    },
    description: { type: String },
    titles: {
      type: [String],
      validate: {
        validator: function (titles) {
          // ✅ Safe validator (does not rely on "this" being defined in message)
          const validTitles = BRANCH_TITLES[this.name];
          if (!validTitles) return false;
          return titles.every(t => validTitles.includes(t));
        },
        // ✅ Static message — doesn’t access `this`
        message: props => "One or more titles are not valid for the selected branch."
      }
    }
  },
  { timestamps: true }
);

export default mongoose.model("Branch", branchSchema);