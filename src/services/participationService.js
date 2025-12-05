import fs from "fs";
import * as html_to_pdf from "html-pdf-node"; // ✔ nouveau module PDF
import * as utilisateurService from "../services/utilisateurService.js";
import * as participationRepository from "../repositories/participationRepository.js";
import eventBus from "../eventBus.js";

// Base64 = encoder un fichier (image/pdf) en texte
// pour l'intégrer dans un HTML ou PDF sans chemin externe.
// pdf-creator-node ne sait pas charger les fichiers du disque comme un navigateur.
const logoBase64 = fs.readFileSync(
  "./public/img/logoAttestation.png",
  "base64"
);
const signatureBase64 = fs.readFileSync(
  "./public/img/signatureAttestation.png",
  "base64"
);
//récup toutes participations (web)
export const findAllParticipations = () => {
  return participationRepository.findAllParticipations();
};

//récup participation par id (web)
export const findParticipationById = async (id) => {
  const participation = await participationRepository.findParticipationById(id);
  if (!participation) throw new Error("Participation introuvable");
  return participation;
};

//récup participations d'un utilisateur (mobile)
export async function findAllParticipationsMobile(utilisateurId) {
  return participationRepository.findParticipationsByUser(utilisateurId);
}

//récup participation par id (mobile)
export async function findParticipationByIdMobile(id, utilisateurId) {
  const participation =
    await participationRepository.findParticipationByIdForUser(
      id,
      utilisateurId
    );
    
  if (!participation) {
    throw new Error("Accès interdit ou participation introuvable");
  }

  return participation;
}

//créer une participation (mobile)
export const createParticipation = async (participationInstance) => {

  participationInstance.statutParticipation = "Prévue";

  participationInstance.attestation = null;

  return participationRepository.createParticipation(participationInstance);
};

export const changerStatut = async (id, newStatut) => {
  const participation = await participationRepository.findParticipationById(id);
  if (!participation) throw new Error("Participation introuvable");

  // mission doit etre en cours pour marquer presence
  if (participation.missionId.statut != "en_cours") {
    throw new Error(
      "Impossible de changer le statut avant le début de la mission"
    );
  }

  participation.statutParticipation = newStatut;

  return participationRepository.updateParticipation(participation);
};

export const evaluerParticipation = async (id, evaluationVal) => {
  const participation = await participationRepository.findParticipationById(id);
  if (!participation) throw new Error("Participation introuvable");

  // mission doit etre terminee pour evaluer benevole
  if (participation.missionId.statut != "terminee") {
    throw new Error("Impossible d'évaluer avant la fin de la mission");
  }

  // convertir number -> text
  const map = {
    1: "Insuffisante",
    2: "Moyenne",
    3: "Bonne",
    4: "Excellente",
  };

  const evaluationTexte = map[evaluationVal];
  if (!evaluationTexte) {
    throw new Error("Valeur d’évaluation invalide");
  }

  //enregistrer évaluation
  participation.evaluation = evaluationTexte;
  await participationRepository.updateParticipation(participation);

  // recalcul crédibilité utilisateur
  await utilisateurService.calculerCredibiliteUtilisateur(
    participation.utilisateurId
  );

  return participation;
};

// Charger template HTML de l'attestation
const templateHTML = fs.readFileSync(
  "./src/templates/attestation.html",
  "utf8"
);

export const genererAttestation = async (id) => {
  const participation = await participationRepository.findParticipationById(id);
  if (!participation) throw new Error("Participation introuvable");

  // mission doit être terminée pour generer attestation
  if (participation.missionId.statut != "terminee") {
    throw new Error("Mission non terminée : attestation impossible");
  }
  // il faut etre présent pour obtenir une attestation
  if (participation.statutParticipation != "Présente") {
    throw new Error(
      "Impossible d'attribuer une attestation si la personne n'est pas Présente"
    );
  }

  // il faut avoir une évaluation avant l'attestation
  if (!participation.evaluation) {
    throw new Error("Veuillez d'abord attribuer une évaluation");
  }

  // lien local
  const outputPath = `./uploads/attestations/attestation-${id}.pdf`;

//generation html final + remplacer les champs
  const htmlContent = templateHTML
    .replace("{{nom}}", participation.utilisateurId.nom)
    .replace("{{prenom}}", participation.utilisateurId.prenom)
    .replace("{{mission}}", participation.missionId.titre)
    .replace(
      "{{date}}",
      participation.missionId.dateMission.toLocaleDateString("fr-FR")
    )
    .replace("{{dateEmission}}", new Date().toLocaleDateString("fr-FR"))
    .replace("{{logoBase64}}", logoBase64)
    .replace("{{signatureBase64}}", signatureBase64);

  const document = {
    content: htmlContent,
  };

  const options = {
    format: "A4",
    landscape: true, // mode paysage
  };

  // génération du pdf
  const pdfBuffer = await html_to_pdf.generatePdf(document, options);

  // sauvegarde du fichier dans /uploads
  fs.writeFileSync(outputPath, pdfBuffer);

  // sauvegarde info participation
  participation.attestation = {
    urlAttestation: outputPath,
    dateEmission: new Date(),
    statutAttestation: "Attribuee",
  };

  // notifier utilisateur attestation attribuée
  eventBus.emit("attestationAttribuee", {
    utilisateurId: participation.utilisateurId,
    missionTitre: participation.missionId.titre,
  });

  return participationRepository.updateParticipation(participation);
};

//supprimer une participation
export const deleteParticipation = async (id) => {
  const participation = await participationRepository.findParticipationById(id);
  if (!participation) throw new Error("Participation introuvable");

  //impossible supprimer si attestation déjà donnée
  if (participation.attestation?.statutAttestation == "Attribuee") {
    throw new Error(
      "Impossible de supprimer une participation avec attestation"
    );
  }

  return participationRepository.deleteParticipation(participation);
};

//telecharger attestation pdf
export const telechargerAttestation = async (id) => {
  const participation = await participationRepository.findParticipationById(id);

  if (!participation) {
    throw new Error("Participation introuvable");
  }

  if (
    !participation.attestation ||
    !participation.attestation.urlAttestation ||
    participation.attestation.statutAttestation !== "Attribuee"
  ) {
    throw new Error("Aucune attestation disponible pour cette participation.");
  }

  // retour fichier pdf (upload)
  return participation.attestation.urlAttestation;
};
