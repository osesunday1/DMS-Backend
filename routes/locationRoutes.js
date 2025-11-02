import express from "express";
import {
  createLocation,
  getLocations,
  getLocationById,
  deleteLocation
} from "../controllers/locationController.js";

const router = express.Router();

router.post("/", createLocation);      // Create Location
router.get("/", getLocations);         // Get All Locations
router.get("/:id", getLocationById);   // Get One Location
router.delete("/:id", deleteLocation); // Delete Location

export default router;