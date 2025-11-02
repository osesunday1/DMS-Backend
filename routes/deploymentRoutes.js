import express from "express";
import {
  createDeployment,
  getAllDeployments,
  getDeploymentById,
  updateDeployment,
  deleteDeployment
} from "../controllers/deploymentController.js";

const router = express.Router();

router.post("/", createDeployment);
router.get("/", getAllDeployments);
router.get("/:id", getDeploymentById);
router.put("/:id", updateDeployment);
router.delete("/:id", deleteDeployment);

export default router;
