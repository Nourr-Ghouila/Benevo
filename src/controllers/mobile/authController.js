import * as authService from "../../services/authService.js";
import Utilisateur from "../../models/utilisateur.js";

export async function login(req, res) {
  try {
    const result = await authService.login(req.body.email, req.body.motDePasse);
    //err mot de passe et email 401
    if (!result) {
      return res.status(401).json({ error: "Identifiants incorrects" });
    }

    return res.json({
      message: "Connexion réussie",
      token: result.token, //flutter a besoin du token pour accéder aux routes protégées
      utilisateur: result.utilisateur, //pour connaitre utilisateur et l'afficher
    });
  } catch (err) {
    console.error(err);
    //err regle metier 400
    return res.status(400).json({ error: err.message });
  }
}

export async function register(req, res) {
  try {
    const newUser = new Utilisateur({
      nom: req.body.nom,
      prenom: req.body.prenom,
      email: req.body.email,
      motDePasse: req.body.motDePasse,
      role: "Benevole",
    });

    const saved = await authService.register(newUser);

    return res.status(201).json({
      message: "Inscription réussie",
      utilisateur: saved,
    });
  } catch (err) {
    console.error(err);

    return res.status(400).json({ error: err.message });
  }
}

export function logout(req, res) {
  return res.json({ message: "Déconnexion réussie" });
}
