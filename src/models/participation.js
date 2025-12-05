import mongoose from "mongoose";

/* utilisateur *<--->* mission
- Utilisateur 1 <---- * Participation
- Mission     1 <---- * Participation
*/

const participationSchema = new mongoose.Schema({

  utilisateurId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Utilisateur",
    required: [true, "L'utilisateur est obligatoire"],
  },

  missionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Mission",
    required: [true, "La mission est obligatoire"],
  },

  evaluation: {
    type: String,
    enum: ["Excellente", "Bonne", "Moyenne", "Insuffisante"],
    default: null
  },

  attestation: {
    dateEmission: {
      type: Date,
    },
    urlAttestation: {
      type: String,
      trim: true,
    },
    statutAttestation: {
      type: String,
      enum: ["Attribuee","Non_attribuee"],
      default: "Non_attribuee",
    },
  },

  statutParticipation: {
    type: String,
    enum: ["Prévue", "Présente", "Absente", "Annulée"],
    default: "Prévue",
  },

}, { timestamps: true });

export default mongoose.model("Participation", participationSchema);
