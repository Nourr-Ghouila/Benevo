import mongoose from "mongoose";

/*
 Utilisateur * <----> * Mission
    - Utilisateur 1 <---- * Candidature
    - Mission     1 <---- * Candidature
*/

const candidatureSchema = new mongoose.Schema({

  utilisateurId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Utilisateur", 
    required: [true, "L'utilisateur est obligatoire"]
  },

  missionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Mission",
    required: [true, "La mission est obligatoire"]
  },

  statut: {
    type: String,
    enum: ["En_attente", "Acceptee", "Refusee"],
    default: "En_attente"
  },

  dateCandidature: {
    type: Date,
    default: Date.now
  }

}, { timestamps: true });

export default mongoose.model("Candidature", candidatureSchema);
