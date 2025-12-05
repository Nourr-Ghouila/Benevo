import * as utilisateurRepository from "../repositories/utilisateurRepository.js";
import * as participationRepository from "../repositories/participationRepository.js";
import eventBus from "../eventBus.js";


//Recupérer tous les utilisateurs
export const findAllUtilisateurs = () => {
  return utilisateurRepository.findAll();
};

//recupérer utilisateur par id
export const findUtilisateurById = async (id) => {
  const utilisateur = await utilisateurRepository.findById(id);
  if (!utilisateur) throw new Error("Utilisateur introuvable");
  return utilisateur;
};

//calcul crédibilité utilisateur
export const calculerCredibiliteUtilisateur = async (utilisateurId) => {
  const utilisateur = await utilisateurRepository.findById(utilisateurId);
  if (!utilisateur) throw new Error("Utilisateur introuvable");

  const participations = await participationRepository.findParticipationsByUser(utilisateurId);

  const noteMapping = {
    "Insuffisante": 1,
    "Moyenne": 2,
    "Bonne": 3,
    "Excellente": 4
  };

  // extraire notes évaluations
  const notes = participations
    .filter(p => p.evaluation)
    .map(p => noteMapping[p.evaluation]);

  //si il n'y a pas de notes->crédibilité moyenne par défaut
  if (notes.length == 0) {
    utilisateur.credibilite = "Moyenne";
  } else {
    //moyenne des notes
    const moyenne = notes.reduce((a, b) => a + b, 0)/notes.length;

    //credibilite selon moyenne
    if (moyenne >= 3.5) utilisateur.credibilite = "Elevee";
    else if (moyenne >= 2) utilisateur.credibilite = "Moyenne";
    else utilisateur.credibilite = "Faible";
  }

  const updated = await utilisateurRepository.update(utilisateur);

  // notifier modification crédibilité utilisateur
  eventBus.emit("credibiliteModifiee", {
    utilisateurId,
    nouvelleCredibilite: updated.credibilite
  });

  return updated;
};


//supprimer un utilisateur
export const deleteUtilisateur = async (id) => {
  const utilisateur = await utilisateurRepository.findById(id);
  if (!utilisateur) throw new Error("Utilisateur introuvable");

  
  // on peut pas supprimer utilisateur s'il a au moins 1 participation ayant une attestation émise
  const participations = await participationRepository.findParticipationsByUser(id);

  const hasAttestation = participations.some(
    p => p.attestation?.statutAttestation == "Attribuee"
  );

  if (hasAttestation) {
    throw new Error("Impossible de supprimer un utilisateur ayant une attestation attribuée");
  }

  return utilisateurRepository.deleteUtilisateur(utilisateur);
};
