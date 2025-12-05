import candidature from "../../models/candidature.js";
import mission from "../../models/mission.js";
import participation from "../../models/participation.js";
import utilisateur from "../../models/utilisateur.js";

//recuperer stats pour dashboard admin
export const getDashboard = async (req, res) => {
  const missions = await mission.countDocuments(); //meth predefinie mongoose

  const benevoles = await utilisateur.countDocuments({ role: "Benevole" });

  const candidatures = await candidature.countDocuments({
    statut: "En_attente",
  });

  const participations = await participation.countDocuments();

  const lastCandidatures = await candidature
    .find()
    .sort({ _id: -1 })//ordre decroissant
    .limit(5)//charger les 5 dernieres candidatures
    .populate("utilisateurId")
    .populate("missionId");

  res.render("admin/dashboard", {
    missions,
    benevoles,
    candidatures,
    participations,
    lastCandidatures,
    utilisateur: req.session.user, 
    //envoyer user pour à chaque page avoir accès infos pour sidebar
  });
};
