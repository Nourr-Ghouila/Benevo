import Candidature from "../models/candidature.js";

export function findAllCandidatures() {
  return Candidature.find().sort({ createdAt: -1 }).populate("utilisateurId").populate("missionId");
}

export function findCandidatureById(id) {
  return Candidature.findById(id).populate("utilisateurId").populate("missionId");
}
export function findAllCandidaturesByUser(utilisateurId) {
  return Candidature.find({ utilisateurId })
    .sort({ createdAt: -1 })
    .populate("missionId");
}

export function findCandidatureByIdForUser(id, utilisateurId) {
  return Candidature.findOne({ _id: id, utilisateurId })
    .populate("missionId");
}

export async function findByUtilisateurEtMission(utilisateurId, missionId) {
  return Candidature.findOne({ utilisateurId, missionId });
}

export function updateCandidature(candidatureInstance) {
  return candidatureInstance.save();
}

export function createCandidature(candidatureInstance) {
  return candidatureInstance.save();
}

