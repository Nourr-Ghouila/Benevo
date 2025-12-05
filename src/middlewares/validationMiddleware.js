import { body, validationResult } from "express-validator";

//validation mobile register
export const validateRegister = [
  body("nom")
    .notEmpty().withMessage("Nom obligatoire")
    .isLength({ min: 2 }).withMessage("Nom trop court"),

  body("prenom")
    .notEmpty().withMessage("Prénom obligatoire")
    .isLength({ min: 2 }).withMessage("Prénom trop court"),

  body("email")
    .notEmpty().withMessage("Email obligatoire")
    .isEmail().withMessage("Format email invalide"),

  body("motDePasse")
    .notEmpty().withMessage("Mot de passe obligatoire")
    .isLength({ min: 6 }).withMessage("6 caractères minimum"),
];

//validation mobile + web login 
export const validateLogin = [
  body("email")
    .notEmpty().withMessage("Email obligatoire")
    .isEmail().withMessage("Email invalide"),

  body("motDePasse")
    .notEmpty().withMessage("Mot de passe obligatoire"),
];

//validation s'inscrire à une mission (candidature)
export const validateCreerCandidature = [
  body("utilisateurId")
    .notEmpty().withMessage("utilisateurId obligatoire")
    .isMongoId().withMessage("ID utilisateur invalide"),

  body("missionId")
    .notEmpty().withMessage("missionId obligatoire")
    .isMongoId().withMessage("ID mission invalide"),
];

export const validateMission = [
  body("titre")
    .notEmpty().withMessage("Titre obligatoire"),

  body("description")
    .notEmpty().withMessage("Description obligatoire"),

  body("lieu")
    .notEmpty().withMessage("Lieu obligatoire"),

  body("dateMission")
    .notEmpty().withMessage("Date de la mission obligatoire")
    .isISO8601().withMessage("Date invalide"), //format iso8601: yyyy-mm-dd

  body("heureDebut")
    .notEmpty().withMessage("Heure de début obligatoire")
    .matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
    .withMessage("Format heure début invalide (HH:mm)"),

  body("heureFin")
    .notEmpty().withMessage("Heure de fin obligatoire")
    .matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
    .withMessage("Format heure fin invalide (HH:mm)"),

  body("urlGuide")
    .notEmpty().withMessage("Guide de mission obligatoire"),
];

export const validateMissionUpdate = [

  body("titre")
    .optional()
    .trim()
    .notEmpty().withMessage("Titre invalide"),

  body("description")
    .optional()
    .trim()
    .notEmpty().withMessage("Description invalide"),

  body("lieu")
    .optional()
    .trim()
    .notEmpty().withMessage("Lieu invalide"),

  body("dateMission")
    .optional()
    .notEmpty().withMessage("Date invalide")
    .isISO8601().withMessage("Format date invalide"),

  body("heureDebut")
    .optional()
    .notEmpty().withMessage("Heure de début invalide")
    .matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
    .withMessage("Format heure début invalide (HH:mm)"),

  body("heureFin")
    .optional()
    .notEmpty().withMessage("Heure de fin invalide")
    //\d entre 0 et 9
    .matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
    .withMessage("Format heure fin invalide (HH:mm)"),

  body("urlGuide")
    .optional()
    .trim()
    .notEmpty().withMessage("Guide invalide"),

];


//pour capter erreurs de validation
//error middleware ne capte que erreur throw

export function handleValidationErrors(req, res, next) {
  //on recupere tableau d'erreurs de validation
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const firstError = errors.array()[0];

   return res.status(400).render("error", { 
  message: first.message,
  layout: false
});

  }

  next();
}
