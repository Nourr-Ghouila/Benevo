import Utilisateur from "../models/utilisateur.js";

export function findAll() { //not equal admin
return Utilisateur.find({ role: { $ne: "Admin" } }) .sort({ createdAt: -1 });}

export function findById(id) {
  return Utilisateur.findById(id);
}


export function update(utilisateurInstance) {
  return utilisateurInstance.save();
}

export function deleteUtilisateur(utilisateurInstance) {
  return utilisateurInstance.deleteOne();
}
