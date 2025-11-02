import Officer from "../models/Officer.js";
import Deployment from "../models/Deployment.js";

// ✅ Create a new officer
export const createOfficer = async (req, res) => {
  try {
    const { name, rank, serviceNumber, dateOfBirth, dateOfCommission, image } = req.body;

    // Prevent duplicate service numbers
    const existing = await Officer.findOne({ serviceNumber });
    if (existing) {
      return res.status(400).json({ message: "Officer with this service number already exists." });
    }
    const imageUrl = image || "https://i.postimg.cc/NM2bWtJ7/nigerian-man-bio-photo-1.jpg";

    const officer = new Officer({
      name,
      rank,
      serviceNumber,
      dateOfBirth,
      dateOfCommission,
      image: imageUrl,
    });

    await officer.save();
    res.status(201).json(officer);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// ✅ Get Officer by ID
export const getOfficerById = async (req, res) => {
  try {
    const { id } = req.params;
    const officer = await Officer.findById(id);

    if (!officer) {
      return res.status(404).json({ message: "Officer not found" });
    }

    res.json(officer);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


export const getOfficers = async (req, res) => {
  try {
    const { location, branch, rank, deploymentStatus } = req.query;
 
    // Step 1: Base query (if rank is provided)
    let officerQuery = {};
    if (rank) officerQuery.rank = rank;

    // Fetch officers matching base filters
    const officers = await Officer.find(officerQuery);

    // Step 2: Attach deployment info
    const officersWithDeployment = await Promise.all(
      officers.map(async (officer) => {
        const deployment = await Deployment.findOne({ officer: officer._id })
          .populate("location branch")
          .sort({ dateOfDeployment: -1 });

        let deploymentState = "No Deployment";
        let monthsServed = 0;
        let progress = 0;

        if (deployment && deployment.dateOfDeployment) {
          const start = new Date(deployment.dateOfDeployment);
          const now = new Date();
          const diffMonths =
            (now.getFullYear() - start.getFullYear()) * 12 +
            (now.getMonth() - start.getMonth());
          monthsServed = diffMonths;

          if (diffMonths < 12) {
            deploymentState = "OK";
            progress = (diffMonths / 12) * 100;
          } else if (diffMonths >= 12 && diffMonths < 18) {
            deploymentState = "Ready for Redeployment";
            progress = ((diffMonths - 12) / 6) * 100;
          } else if (diffMonths >= 18) {
            deploymentState = "Overdue";
            progress = 100;
          }
        }

        return {
          ...officer.toObject(),
          currentDeployment: deployment
            ? {
                location: deployment.location?.unit || "N/A",
                branch: deployment.branch?.name || "N/A",
                dateOfDeployment: deployment.dateOfDeployment,
              }
            : null,
          monthsServed,
          deploymentStatus: deploymentState,
          progress,
        };
      })
    );

    // Step 3: Apply deployment-related filters
    let filtered = officersWithDeployment;

    if (location) {
      filtered = filtered.filter(
        (o) =>
          o.currentDeployment?.location &&
          o.currentDeployment.location.toLowerCase().includes(location.toLowerCase())
      );
    }

    if (branch) {
      filtered = filtered.filter(
        (o) =>
          o.currentDeployment?.branch &&
          o.currentDeployment.branch.toLowerCase().includes(branch.toLowerCase())
      );
    }

    if (deploymentStatus) {
      filtered = filtered.filter(
        (o) =>
          o.deploymentStatus &&
          o.deploymentStatus.toLowerCase() === deploymentStatus.toLowerCase()
      );
    }
    
    res.status(200).json(filtered);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};