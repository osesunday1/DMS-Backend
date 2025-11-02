import express from "express";
import { createOfficer, getOfficers, getOfficerById } from "../controllers/officerController.js";

const router = express.Router();

router.post("/", createOfficer);
router.get("/", getOfficers);
router.get("/:id", getOfficerById);

export default router;