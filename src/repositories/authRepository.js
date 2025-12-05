import Utilisateur from "../models/utilisateur.js";

export function findByEmail(email) {
  return Utilisateur.findOne({ email });
}

export function findById(id) {
  return Utilisateur.findById(id);
}

export function saveUser(utilisateurInstance) {
  return utilisateurInstance.save();
}

export function updateUser(id, data) {
  return Utilisateur.findByIdAndUpdate(id, data, { new: true });
}
