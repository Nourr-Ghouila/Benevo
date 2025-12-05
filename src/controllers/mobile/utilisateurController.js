import * as utilisateurService from "../../services/utilisateurService.js";
import Utilisateur from "../../models/utilisateur.js";

//infos personnelles
export const getMe = async (req, res) => {
  try {
    const userId = req.utilisateur.id; // récupéré depuis le token

    const user = await Utilisateur.findById(userId).select("-motDePasse");
    if (!user) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }

    res.status(200).json(user);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


