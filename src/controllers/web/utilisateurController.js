import * as utilisateurService from "../../services/utilisateurService.js";
import Utilisateur from "../../models/utilisateur.js";

export const getAllUtilisateurs = async (req, res) => {
  try {
    const utilisateurs = await utilisateurService.findAllUtilisateurs();
    res.render("utilisateurs/utilisateursList", { utilisateurs });
  } catch (error) {
    res.status(500).render("error", { message: error.message });
  }
};

export const getUtilisateurById = async (req, res) => {
  try {
    const utilisateur = await utilisateurService.findUtilisateurById(req.params.id);
    res.render("utilisateurs/utilisateurDetails", { utilisateur });

  } catch (error) {
    res.status(500).render("error", { message: error.message });
  }
};
//crediibilite utilisateur
export const calculerCredibiliteUtilisateur = async (req, res) => {
  try {
    await utilisateurService.calculerCredibiliteUtilisateur(req.params.id);
    res.redirect(`/utilisateurs/${req.params.id}`);
  } catch (error) {
    res.status(500).render("error", { message: error.message });
  }
};

export const deleteUtilisateur = async (req, res) => {
  try {
    await utilisateurService.deleteUtilisateur(req.params.id);
    res.redirect("/utilisateurs");
  } catch (error) {
    res.status(500).render("error", { message: error.message });
  }
};


