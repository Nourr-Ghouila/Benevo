import * as candidatureRepository from "../repositories/candidatureRepository.js";
import Participation from "../models/participation.js";
import * as participationRepository from "../repositories/participationRepository.js";
import Mission from "../models/mission.js";
import Utilisateur from "../models/utilisateur.js";
import * as participationService from "./participationService.js";
import eventBus from "../eventBus.js";

//récup toutes candidatures (web)
export async function findAllCandidatures() {
  return candidatureRepository.findAllCandidatures();
}
//récup candidatures d'un utilisateur (mobile)
export async function findAllCandidaturesMobile(utilisateurId) {

  return candidatureRepository.findAllCandidaturesByUser(utilisateurId);
}
//récup candidature par id (mobile)
export async function findCandidatureByIdMobile(id, utilisateurId) {

  const candidature = await candidatureRepository.findCandidatureByIdForUser(id, utilisateurId);

  if (!candidature) {
    throw new Error("Accès interdit ou candidature introuvable");
  }

  return candidature;
}
//récup candidature par id (web)
export async function findCandidatureById(id) {
  return candidatureRepository.findCandidatureById(id);
}

//accepter (web)
export async function accepterCandidature(id) {

  const candidature = await candidatureRepository.findCandidatureById(id);
  if (!candidature) throw new Error("Candidature introuvable");

  candidature.statut = "Acceptee";

  await candidatureRepository.updateCandidature(candidature);

  const existing = await participationRepository.findByUtilisateurEtMission(
    candidature.utilisateurId,
    candidature.missionId
  );

  if (!existing) {
    const participationInstance = new Participation({
      utilisateurId: candidature.utilisateurId,
      missionId: candidature.missionId,
      statutParticipation: "Prévue",
      evaluation: null,
      attestation: []
    });

    await participationService.createParticipation(participationInstance);
  }
const mission = await Mission.findById(candidature.missionId);

  // notifier utilisateur acceptation
  eventBus.emit("candidatureAcceptee", {
    utilisateurId: candidature.utilisateurId,
missionTitre: mission.titre  });

  return candidature;
}

//refuser (web)
export async function refuserCandidature(id) {
  const candidature = await candidatureRepository.findCandidatureById(id);
  if (!candidature) throw new Error("Candidature introuvable");

  candidature.statut = "Refusee";
  await candidatureRepository.updateCandidature(candidature);

  const mission = await Mission.findById(candidature.missionId);

  // notifier utilisateur refus
  eventBus.emit("candidatureRefusee", {
    utilisateurId: candidature.utilisateurId,
    missionTitre: mission.titre 
  });

  return candidature;
}


//creer / s'inscrire (mobile)
export async function creerCandidature(candidatureInstance) {

  const { utilisateurId, missionId } = candidatureInstance;

  // Vérifier existence utilisateur
  const utilisateur = await Utilisateur.findById(utilisateurId);
  if (!utilisateur) {
    throw new Error("Utilisateur introuvable");
  }

  // Vérifier existence mission
  const mission = await Mission.findById(missionId);
  if (!mission) {
    throw new Error("Mission introuvable");
  }
  //on ne peut pas postuler à une mission annulée
  if (mission.statut == "annulee") {
    throw new Error("Impossible de postuler : cette mission a été annulée.");
  }

  //on ne peut pas postuler à une mission en cours
  if (mission.statut == "en_cours") {
    throw new Error("Impossible de postuler : la mission a déjà commencé.");
  }
//on ne peut pas postuler à une mission terminée
  if (mission.statut == "terminee") {
    throw new Error("Impossible de postuler : la mission est déjà terminée.");
  }

  // il faut ouverte pour acccepter candidature
  if (mission.statut !== "ouverte") {
    throw new Error("Les candidatures ne sont pas ouvertes pour cette mission.");
  }

  // empêcher candidature en double
  const existing = await candidatureRepository.findByUtilisateurEtMission(
    utilisateurId,
    missionId
  );

  if (existing) {
    throw new Error("Vous avez déjà candidaté à cette mission.");
  }

  // empêcher participation existante
  const participation = await participationRepository.findByUtilisateurEtMission(
    utilisateurId,
    missionId
  );
  if (participation) {
    throw new Error("Vous participez déjà à cette mission.");
  }

  const nouvelle = await candidatureRepository.createCandidature(candidatureInstance);

  // notifier admin
  eventBus.emit("nouvelleCandidature", {
    missionId,
    missionTitre: mission.titre,
    utilisateurId
  });

  return nouvelle;
}

