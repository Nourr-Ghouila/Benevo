import mongoose from "mongoose";

const missionSchema = new mongoose.Schema(
  {
    titre: {
      type: String,
      required: [true, "Titre obligatoire"],
      trim: true,
    },

    description: {
      type: String,
      required: [true, "Description obligatoire"],
      trim: true,
    },

    lieu: {
      type: String,
      required: [true, "Lieu obligatoire"],
      trim: true,
    },

    dateMission: {
      type: Date,
      required: [true, "Date de mission obligatoire"],
    },

    heureDebut: {
      type: String,
      required: [true, "Heure de début obligatoire"],
      match: [/^([01]\d|2[0-3]):([0-5]\d)$/, "Format HH:mm invalide"],
    },

    heureFin: {
      type: String,
      required: [true, "Heure de fin obligatoire"],
      match: [/^([01]\d|2[0-3]):([0-5]\d)$/, "Format HH:mm invalide"],
    },

    statut: {
      type: String,
      enum: ["creee", "ouverte", "en_cours", "terminee", "annulee"],
      default: "creee",
    },

    urlGuide: {
      type: String,
      required: [true, "URL du guide obligatoire"],
      trim: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Mission", missionSchema);
