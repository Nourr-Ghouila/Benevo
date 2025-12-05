  import Participation from "../models/participation.js";

  export function findAllParticipations() {
    return Participation.find()
      .sort({ createdAt: -1 })
      .populate("utilisateurId")
      .populate("missionId");
  }

  export function findParticipationById(id) {
    return Participation.findById(id)
      .populate("utilisateurId")
      .populate("missionId");
  }

  export function findParticipationsByUser(utilisateurId) {
    return Participation.find({ utilisateurId })
      .populate("missionId")
      .sort({ createdAt: -1 });
  }

  export function findParticipationByIdForUser(id, utilisateurId) {
    return Participation.findOne({ _id: id, utilisateurId })
      .populate("missionId");
  }

  export function findByUtilisateurEtMission(utilisateurId, missionId) {
    return Participation.findOne({
      utilisateurId,
      missionId
    })
      .populate("utilisateurId")
      .populate("missionId");
  }

  export function createParticipation(instance) {
    return instance.save();
  }

  export function updateParticipation(instance) {
    return instance.save();
  }

  export function deleteParticipation(instance) {
    return instance.deleteOne();
  }
