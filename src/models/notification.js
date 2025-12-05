import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    utilisateurId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Utilisateur",
      required: [true, "L'utilisateur est obligatoire"],
    },

    message: {
      type: String,
      required: [true, "Le message est obligatoire"],
      trim: true,
    },

    type: {
      type: String,
      enum: [
        "CANDIDATURE",
        "CANDIDATURE_ACCEPTEE",
        "CANDIDATURE_REFUSEE",
        "MISSION_MODIFIEE",
        "MISSION_ANNULEE",
        "MISSION_SUPPRIMEE",
        "ATTESTATION",
      ],
      required: true,
    },

    lu: {
      type: Boolean,
      default: false,
    },

    lienCible: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Notification", notificationSchema);
