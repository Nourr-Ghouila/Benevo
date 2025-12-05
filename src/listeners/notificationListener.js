import eventBus from "../eventBus.js";
import { createNotification } from "../services/notificationService.js";
import Participation from "../models/participation.js";
//eventBus= systeme d'evenements interne (publisher/subscribe)
//permet de reagir auto

//evenement est émis dans service eventBus.emit
//ce fichier ecoute evenements et notif est creee auto et stockee en bd


const ID_ADMIN = "692f74b641c5a008c261eb98";

//declenchement evenement "nouvelleCandidature"
eventBus.on("nouvelleCandidature", (cand) => {
  createNotification({
    utilisateurId: ID_ADMIN,
    message: `Nouvelle candidature pour la mission "${cand.missionTitre}"`,
    type: "CANDIDATURE"
  });
});

// mission modifiée
eventBus.on("missionModifiee", async (mission) => {
  const participations = await Participation.find({ missionId: mission._id });

  for (const p of participations) {
    await createNotification({
      utilisateurId: p.utilisateurId,
      message: `La mission "${mission.titre}" à laquelle vous êtes inscrit a été mise à jour.`,
      type: "MISSION_MODIFIEE"
    });
  }
});

// mission annulée
eventBus.on("missionAnnulee", async (mission) => {
  const participations = await Participation.find({ missionId: mission._id });

  for (const p of participations) {
    await createNotification({
      utilisateurId: p.utilisateurId,
      message: `La mission "${mission.titre}" à laquelle vous étiez inscrit a été annulée.`,
      type: "MISSION_ANNULEE"
    });
  }
});

// candidature acceptée
eventBus.on("candidatureAcceptee", (cand) => {
  createNotification({
    utilisateurId: cand.utilisateurId,
    message: `Votre candidature à la mission "${cand.missionTitre}" a été acceptée.`,
    type: "CANDIDATURE_ACCEPTEE"
  });
});

// candidature refusée
eventBus.on("candidatureRefusee", (cand) => {
  createNotification({
    utilisateurId: cand.utilisateurId,
    message: `Votre candidature à la mission "${cand.missionTitre}" a été refusée.`,
    type: "CANDIDATURE_REFUSEE"
  });
});

// attestation attribuée
eventBus.on("attestationAttribuee", async (data) => {
  createNotification({
    utilisateurId: data.utilisateurId,
    message: `Une attestation a été ajoutée pour la mission "${data.missionTitre}".`,
    type: "ATTESTATION"
  });
});

// mission supprimée
eventBus.on("missionSupprimee", async (mission) => {
  const participations = await Participation.find({ missionId: mission._id });

  for (const p of participations) {
    await createNotification({
      utilisateurId: p.utilisateurId,
      message: `La mission "${mission.titre}" à laquelle vous étiez inscrit a été supprimée.`,
      type: "MISSION_SUPPRIMEE"
    });
  }
});

