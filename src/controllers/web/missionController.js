import * as missionService from "../../services/missionService.js";
import Mission from "../../models/mission.js";

export const getAllMissions = async (req, res) => {
  try {
    const missions = await missionService.findAllMissions();
    res.render("missions/missionsList", { title: "Liste des missions", missions });
  } catch (error) {
    res.status(500).render("error", { message: error.message });
  }
};

export const getMissionById = async (req, res) => {
  try {
    const mission = await missionService.findMissionById(req.params.id);
    res.render("missions/missionDetails", { mission });
  } catch (error) {
    res.status(404).render("error", { message: error.message });
  }
};

//afficher form creer mission
export const showCreateMissionForm = (req, res) => {
  res.render("missions/missionCreate", { title: "Créer une mission" });
};

export const createMission = async (req, res) => {
  try {
    const missionInstance = new Mission(req.body);   

    await missionService.createMission(missionInstance);
    res.redirect("/missions");

  } catch (error) {
    res.status(400).render("error", { message: error.message });
  }
};

export const showEditMissionForm = async (req, res) => {
  try {
    const mission = await missionService.findMissionById(req.params.id);
    res.render("missions/missionEdit", { mission });
  } catch (error) {
    res.status(404).render("error", { message: error.message });
  }
};

export const changerStatut = async (req, res) => {
  try {
    const { statut } = req.body;
    const { id } = req.params;

    await missionService.changerStatut(id, statut);

    res.redirect("/missions");
  } catch (error) {
    res.status(400).render("error", { message: error.message });
  }
};




export const updateMission = async (req, res) => {
  try {
    await missionService.updateMission(req.params.id, req.body);
    res.redirect(`/missions/${req.params.id}`);
  } catch (error) {
    res.status(400).render("error", { message: error.message });
  }
};

export const deleteMission = async (req, res) => {
  try {
    await missionService.deleteMission(req.params.id);


    res.redirect("/missions");
  } catch (error) {
    res.status(400).render("error", { message: error.message });
  }
};
