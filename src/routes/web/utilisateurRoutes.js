import express from "express";
import * as utilisateurController from "../../controllers/web/utilisateurController.js";
import { isLoggedIn, isAdmin } from "../../middlewares/isLoggedIn.js";


const router = express.Router();
router.use(isLoggedIn, isAdmin);


router.get("/", utilisateurController.getAllUtilisateurs);

router.get("/:id", utilisateurController.getUtilisateurById);

router.post("/:id/credibilite/recalculer", utilisateurController.calculerCredibiliteUtilisateur);

router.delete("/:id", utilisateurController.deleteUtilisateur);

export default router;
