import Mission from "../models/mission.js";

export function findAllMissions() {
 return Mission.find()
    .sort({ createdAt: -1 })   
}
export function findMissionById(id) {
  return Mission.findById(id);
}
export async function findAllMissionsFront() {
  return Mission.find({ statut: "ouverte" });
}

export function createMission(missionInstance) {
  return missionInstance.save();
}

export function updateMission(missionInstance) {
  return missionInstance.save();
}

export function deleteMission(missionInstance) {
  return missionInstance.deleteOne();
}
