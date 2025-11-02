import Location from "../models/Location.js";

// ✅ Create a new Location
export const createLocation = async (req, res) => {
  try {
    const { command, state, unit } = req.body;

    // Check for duplicates (same command + state + unit)
    const existing = await Location.findOne({ command, state, unit });
    if (existing) {
      return res
        .status(400)
        .json({ message: "Location already exists for this command and state." });
    }

    const location = new Location({ command, state, unit });
    await location.save();
    res.status(201).json(location);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ✅ Get all Locations
export const getLocations = async (req, res) => {
  try {
    const locations = await Location.find().sort({ command: 1, state: 1 });
    res.json(locations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get Location by ID
export const getLocationById = async (req, res) => {
  try {
    const { id } = req.params;
    const location = await Location.findById(id);

    if (!location) {
      return res.status(404).json({ message: "Location not found." });
    }

    res.json(location);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Delete Location
export const deleteLocation = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Location.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ message: "Location not found." });
    }

    res.json({ message: "Location deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
