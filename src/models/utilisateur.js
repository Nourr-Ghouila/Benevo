import mongoose from "mongoose";

const utilisateurSchema = new mongoose.Schema({

  nom: { 
    type: String, 
    required: [true, "Le nom est obligatoire"],
    trim: true,
    minlength: [2, "Le nom doit contenir au moins 2 caractères"]
  },

  prenom: { 
    type: String, 
    required: [true, "Le prénom est obligatoire"],
    trim: true,
    minlength: [2, "Le prénom doit contenir au moins 2 caractères"]
  },

  email: { 
    type: String, 
    required: [true, "L'email est obligatoire"],
    unique: true,
    lowercase: true,
    trim: true
  },

  motDePasse: { 
    type: String, 
    required: [true, "Le mot de passe est obligatoire"],
    minlength: [6, "Le mot de passe doit contenir au moins 6 caractères"]
  },

  role: { 
    type: String, 
    enum: ["Benevole", "Admin"],
    default: "Benevole"
  },

  credibilite: {
    type: String,
    enum: ["Faible", "Moyenne", "Elevee"],
    default: "Moyenne",
  },

}, { timestamps: true });

export default mongoose.model("Utilisateur", utilisateurSchema);
