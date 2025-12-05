import cron from "node-cron";//biblio de cron jobs (taches auto et planifiées)
import Mission from "../models/mission.js";

export function runMissionStatutsCron() {
  //chauque 30 sec : sec min heure jourMois mois jourSemaine
  cron.schedule("*/30 * * * * *", async () => {

    const now = new Date();
    const missions = await Mission.find({});

    for (let mission of missions) {

      //pour creer date type: 2025-12-10 10:00:00
      //il enregistre selon fuseau UTC donc decalage 1 heure
      
      const missionDebut = new Date(mission.dateMission);
      const [hd, md] = mission.heureDebut.split(":");
      missionDebut.setHours(hd, md, 0, 0);

      const missionFin = new Date(mission.dateMission);
      const [hf, mf] = mission.heureFin.split(":");
      missionFin.setHours(hf, mf, 0, 0);

      // ouverte → en_cours
      if (mission.statut == "ouverte" && now >= missionDebut) {
        mission.statut = "en_cours";
      }

      // en_cours → terminee
      if (mission.statut == "en_cours" && now >= missionFin) {
        mission.statut = "terminee";
      }

      await mission.save();
    }

  });
}
