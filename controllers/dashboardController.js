import Officer from "../models/Officer.js";
import Deployment from "../models/Deployment.js";

// ✅ Get Dashboard Summary
export const getDashboardSummary = async (req, res) => {
  try {
    // Fetch all officers
    const officers = await Officer.find();
    const totalOfficers = officers.length; // ✅ count total officers

    // Initialize counters
    let okCount = 0;
    let readyCount = 0;
    let overdueCount = 0;
    let undeployedCount = 0;

    // Loop through officers and check their latest deployment
    await Promise.all(
      officers.map(async (officer) => {
        const deployment = await Deployment.findOne({ officer: officer._id })
          .populate("location branch")
          .sort({ dateOfDeployment: -1 });

        if (deployment && deployment.dateOfDeployment) {
          const start = new Date(deployment.dateOfDeployment);
          const now = new Date();
          const diffMonths =
            (now.getFullYear() - start.getFullYear()) * 12 +
            (now.getMonth() - start.getMonth());

          if (diffMonths < 12) {
            okCount++;
          } else if (diffMonths >= 12 && diffMonths < 18) {
            readyCount++;
          } else if (diffMonths >= 18) {
            overdueCount++;
          }
        } else {
          // ✅ Officers with no deployment at all
          undeployedCount++;
        }
      })
    );

    // ✅ Return summary
    res.status(200).json({
      OK: okCount,
      "Ready for Redeployment": readyCount,
      Overdue: overdueCount,
      "No Deployment": undeployedCount,
      totalDeployments: okCount + readyCount + overdueCount,
      totalOfficers, // ✅ added total officers count
    });
  } catch (error) {
    console.error("Error fetching dashboard summary:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};