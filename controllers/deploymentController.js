import Deployment from "../models/Deployment.js";
import Officer from "../models/Officer.js";
import Location from "../models/Location.js";

// Create new deployment
export const createDeployment = async (req, res) => {
  try {
    const { officer, location, branch, appointmentTitle, dateOfDeployment, dateOfRelief, remarks } = req.body;

    // Ensure officer and location exist before creating deployment
    const officerExists = await Officer.findById(officer);
    const locationExists = await Location.findById(location);

    if (!officerExists || !locationExists) {
      return res.status(400).json({ message: "Invalid officer or location ID" });
    }

    const newDeployment = new Deployment({
      officer,
      location,
      branch,
      appointmentTitle,
      dateOfDeployment,
      dateOfRelief,
      remarks,
    });

    await newDeployment.save();
    res.status(201).json(newDeployment);
  } catch (error) {
    console.error("Error creating deployment:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get all deployments
export const getAllDeployments = async (req, res) => {
  try {
    const deployments = await Deployment.find()
      .populate("officer")
      .populate("location")
      .populate("branch");
    res.status(200).json(deployments);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get deployment by ID
export const getDeploymentById = async (req, res) => {
  try {
    const deployment = await Deployment.findById(req.params.id)
      .populate("officer")
      .populate("location")
      .populate("branch");

    if (!deployment) {
      return res.status(404).json({ message: "Deployment not found" });
    }

    res.status(200).json(deployment);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Update deployment
export const updateDeployment = async (req, res) => {
  try {
    const updatedDeployment = await Deployment.findByIdAndUpdate(req.params.id, req.body, { new: true });

    if (!updatedDeployment) {
      return res.status(404).json({ message: "Deployment not found" });
    }

    res.status(200).json(updatedDeployment);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Delete deployment
export const deleteDeployment = async (req, res) => {
  try {
    const deletedDeployment = await Deployment.findByIdAndDelete(req.params.id);
    if (!deletedDeployment) {
      return res.status(404).json({ message: "Deployment not found" });
    }

    res.status(200).json({ message: "Deployment deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
