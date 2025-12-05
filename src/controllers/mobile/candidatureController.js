import * as candidatureService from "../../services/candidatureService.js";
import Candidature from "../../models/candidature.js";
import eventBus from "../../eventBus.js";

export const getAllCandidatures = async (req, res) => {
  try {
    const candidatures = await candidatureService.findAllCandidaturesMobile(req.utilisateur._id);
    res.status(200).json(candidatures);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getCandidatureById = async (req, res) => {
  try {
    const { id } = req.params;
    const candidature = await candidatureService.findCandidatureByIdMobile(id, req.utilisateur._id);

    res.status(200).json(candidature);

  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};


export async function creerCandidature(req, res) {
  try {
    const { utilisateurId, missionId } = req.body;

    const candidatureInstance = new Candidature({
      utilisateurId,
      missionId,
      statut: "En_attente",
      dateCandidature: new Date()
    });

    const nouvelle = await candidatureService.creerCandidature(candidatureInstance);

    return res.status(201).json({
      message: "Candidature créée avec succès",
      candidature: nouvelle
    });

  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
}
