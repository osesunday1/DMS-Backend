import Branch from "../models/Branch.js";

// ✅ Create a new Branch
export const createBranch = async (req, res) => {
  try {
    const { name, description, titles } = req.body;

    // Prevent duplicates
    const existing = await Branch.findOne({ name });
    if (existing) {
      return res.status(400).json({ message: "Branch already exists" });
    }

    const branch = new Branch({ name, description, titles });
    await branch.save();

    res.status(201).json(branch);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ✅ Get all Branches
export const getBranches = async (req, res) => {
  try {
    const branches = await Branch.find().sort({ name: 1 });
    res.json(branches);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get Branch by ID
export const getBranchById = async (req, res) => {
  try {
    const { id } = req.params;
    const branch = await Branch.findById(id);

    if (!branch) {
      return res.status(404).json({ message: "Branch not found" });
    }

    res.json(branch);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Delete Branch
export const deleteBranch = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Branch.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: "Branch not found" });
    }
    res.json({ message: "Branch deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};