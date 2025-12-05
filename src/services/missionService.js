import * as missionRepository from "../repositories/missionRepository.js";
import Mission from "../models/mission.js";
import eventBus from "../eventBus.js";

//fonction verif si meme jour
function isSameDay(date1, date2) {
  return (
    date1.getFullYear() == date2.getFullYear() &&
    date1.getMonth() == date2.getMonth() &&
    date1.getDate() == date2.getDate()
  );
}
//recup toutes les missions
export async function findAllMissions() {
  return missionRepository.findAllMissions();
}

//recup toutes les missions front avec statut ouvert
export async function getAllMissionsFront() {
  return missionRepository.findAllMissionsFront();
}

//recup mission par id
export async function findMissionById(id) {
  const mission = await missionRepository.findMissionById(id);
  if (!mission) throw new Error("Mission introuvable");
  return mission;
}

//creer une mission
export async function createMission(missionInstance) {
  missionInstance.statut = "creee";

  const { dateMission, heureDebut, heureFin } = missionInstance;

  // validations
  if (!dateMission || !heureDebut || !heureFin) {
    throw new Error("Date, heure début et heure fin sont obligatoires");
  }

  const now = new Date();
  const missionDate = new Date(dateMission);

  // interdit date passée
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (missionDate < today) {
    throw new Error("La date de la mission ne peut pas être dans le passé");
  }

  // construction date heures complètes
  const [hDebut, mDebut] = heureDebut.split(":").map(Number);
  const [hFin, mFin] = heureFin.split(":").map(Number);

  const missionDebut = new Date(dateMission);
  missionDebut.setHours(hDebut, mDebut, 0);

  const missionFin = new Date(dateMission);
  missionFin.setHours(hFin, mFin, 0);

  // heure fin doit etre > debut
  if (missionFin <= missionDebut) {
    throw new Error("L'heure de fin doit être supérieure à l'heure de début");
  }

  // si aujourdhui-> on verif heures
  if (isSameDay(missionDate, now)) {
    if (missionDebut <= now) {
      throw new Error("L'heure de début ne peut pas être déjà passée");
    }
    if (missionFin <= now) {
      throw new Error("L'heure de fin est déjà passée");
    }
  }

  return missionRepository.createMission(missionInstance);
}

//mettre a jour une mission
export async function updateMission(id, data) {
  const mission = await missionRepository.findMissionById(id);
  if (!mission) throw new Error("Mission introuvable");

  mission.titre = data.titre ?? mission.titre;
  mission.description = data.description ?? mission.description;
  mission.lieu = data.lieu ?? mission.lieu;
  mission.urlGuide = data.urlGuide ?? mission.urlGuide;

  const newDate = data.dateMission ?? mission.dateMission;
  const newHeureDebut = data.heureDebut ?? mission.heureDebut;
  const newHeureFin = data.heureFin ?? mission.heureFin;

  const now = new Date();
  const missionDate = new Date(newDate);

  // interdit date passée
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (missionDate < today) {
    throw new Error("La date de la mission ne peut pas être dans le passé");
  }

  // construction date heures complètes
  const [hDebut, mDebut] = newHeureDebut.split(":").map(Number);
  const [hFin, mFin] = newHeureFin.split(":").map(Number);

  const missionDebut = new Date(newDate);
  missionDebut.setHours(hDebut, mDebut, 0);

  const missionFin = new Date(newDate);
  missionFin.setHours(hFin, mFin, 0);

  // heure fin doit etre > debut
  if (missionFin <= missionDebut) {
    throw new Error("L'heure de fin doit être supérieure à l'heure de début");
  }

  // si aujourdhui-> on verif heures
  if (isSameDay(missionDate, now)) {
    if (missionDebut <= now) {
      throw new Error("L'heure de début ne peut pas être déjà passée");
    }
    if (missionFin <= now) {
      throw new Error("L'heure de fin est déjà passée");
    }
  }

  // assignation finale des champs
  mission.dateMission = newDate;
  mission.heureDebut = newHeureDebut;
  mission.heureFin = newHeureFin;

  const updated = await missionRepository.updateMission(mission);

  // notifier modification mission
  eventBus.emit("missionModifiee", updated);
  return updated;
}

//supprimer une mission
export async function deleteMission(id) {
  const mission = await missionRepository.findMissionById(id);
  if (!mission) throw new Error("Mission introuvable pour suppression");

  const deleted = await missionRepository.deleteMission(mission);
  
  //si supprimee on notifie benevoles
  eventBus.emit("missionSupprimee", mission);
  return deleted;
}

//changer statut mission (ouverte/annulée)
export async function changerStatut(id, nouveauStatut) {
  const mission = await missionRepository.findMissionById(id);
  if (!mission) throw new Error("Mission introuvable");
  
  //sauf ouverte ou annulée sont changés manuellement
  if (nouveauStatut !== "ouverte" && nouveauStatut !== "annulee") {
    throw new Error("Ce statut ne peut pas être modifié manuellement");
  }

  mission.statut = nouveauStatut;

  const updated = await missionRepository.updateMission(mission);
  
  //si annulee on notifie les benevoles
  if (nouveauStatut == "annulee") {
    eventBus.emit("missionAnnulee", updated);
  }

  return updated;
}
