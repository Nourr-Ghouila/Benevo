import * as missionService from "../../services/missionService.js";

export const getAllMissions = async (req, res) => {
  try {
    const missions = await missionService.getAllMissionsFront();
    res.status(200).json(missions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getMissionById = async (req, res) => {
  try {
    const { id } = req.params;
    const mission = await missionService.findMissionById(id);
    if (!mission) return res.status(404).json({ message: "Mission non trouvée" });
    res.status(200).json(mission);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

