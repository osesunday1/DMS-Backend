import express from "express";
import {
  createBranch,
  getBranches,
  getBranchById,
  deleteBranch
} from "../controllers/branchController.js";

const router = express.Router();

router.post("/", createBranch);        // Create a Branch
router.get("/", getBranches);           // Get all Branchs
router.get("/:id", getBranchById);     // Get one Branch
router.delete("/:id", deleteBranch);   // Delete department

export default router;