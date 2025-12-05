import express from "express";
import * as participationController from "../../controllers/web/participationController.js";
import { isLoggedIn, isAdmin } from "../../middlewares/isLoggedIn.js";

const router = express.Router();
router.use(isLoggedIn, isAdmin);

router.get("/", participationController.getAllParticipations);
router.get("/:id", participationController.getParticipationById);

router.post("/:id/statut", participationController.changerStatut);
router.post("/:id/evaluer", participationController.evaluer);

router.post("/:id/attestation/generer", participationController.genererAttestation);
router.get("/:id/attestation/telecharger", participationController.telechargerAttestation);


router.delete("/:id", participationController.deleteParticipation);



export default router;
