import * as participationService from "../../services/participationService.js";
import Participation from "../../models/participation.js";

export const getAllParticipations = async (req, res) => {
  try {
    const participations = await participationService.findAllParticipations();
    res.render("participations/participationsList", { participations });
  } catch (error) {
    res.status(500).render("error", { message: error.message });
  }
};

export const getParticipationById = async (req, res) => {
  try {
    const participation = await participationService.findParticipationById(
      req.params.id
    );
    res.render("participations/participationDetails", { participation });
  } catch (error) {
    res.status(404).render("error", { message: error.message });
  }
};



export const changerStatut = async (req, res) => {
  try {
    await participationService.changerStatut(
      req.params.id,
      req.body.statutParticipation
    );
    res.redirect(`/participations/${req.params.id}`);
  } catch (error) {
    res.status(400).render("error", { message: error.message });
  }
};

//evaluer participation
export const evaluer = async (req, res) => {
  try {
    await participationService.evaluerParticipation(
      req.params.id,
      req.body.evaluationValue
    );
    res.redirect(`/participations/${req.params.id}`);
  } catch (error) {
    res.status(400).render("error", { message: error.message });
  }
};

//generer attestation
export const genererAttestation = async (req, res) => {
  try {
    await participationService.genererAttestation(req.params.id);
    res.redirect(`/participations/${req.params.id}`);
  } catch (error) {
    res.status(400).render("error", { message: error.message });
  }
};

export const deleteParticipation = async (req, res) => {
  try {
    await participationService.deleteParticipation(req.params.id);
    res.redirect("/participations");
  } catch (error) {
    res.status(400).render("error", { message: error.message });
  }
};
//telecharger attestation
export const telechargerAttestation = async (req, res) => {
  try {
    const filePath = await participationService.telechargerAttestation(
      req.params.id
    );

    // envoi du fichier au client (telechargement)
    return res.download(filePath, `attestation-${req.params.id}.pdf`);
  } catch (error) {
    return res.status(404).render("error", { message: error.message });
  }
};
