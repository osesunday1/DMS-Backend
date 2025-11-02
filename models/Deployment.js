import mongoose from "mongoose";

const deploymentSchema = new mongoose.Schema(
  {
    officer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Officer",
      required: true
    },
    location: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Location",
      required: true
    },
    branch: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Branch",
      required: true
    },
    appointmentTitle: {
      type: String,
      required: true,
      validate: {
        validator: async function (value) {
          const Branch = mongoose.model("Branch");
          const branch = await Branch.findById(this.branch);
          if (!branch) return false;
          return branch.titles.includes(value);
        },
        message: props => `${props.value} is not a valid appointment for the selected branch.`
      }
    },
    dateOfDeployment: {
      type: Date,
      required: true
    },
    dateOfRelief: {
      type: Date
    },
    remarks: {
      type: String
    }
  },
  { timestamps: true }
);

export default mongoose.model("Deployment", deploymentSchema);