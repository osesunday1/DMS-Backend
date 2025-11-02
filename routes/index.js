import express from "express";
import officerRoutes from "./officerRoutes.js";
import locationRoutes from "./locationRoutes.js";
import deploymentRoutes from "./deploymentRoutes.js";
import branchRoutes from "./branchRoutes.js"; 
import dashboardRoutes from "./dashboardRoutes.js";



const router = express.Router();

// Mount all route modules here
router.use("/officers", officerRoutes);
router.use("/locations", locationRoutes);
router.use("/deployments", deploymentRoutes);
router.use("/branch", branchRoutes); 
router.use("/dashboard", dashboardRoutes);


export default router;







