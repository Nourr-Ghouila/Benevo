import express from "express";
import * as candidatureController from "../../controllers/web/candidatureController.js";
import { isLoggedIn, isAdmin } from "../../middlewares/isLoggedIn.js";

const router = express.Router();

//1er qui s'applique sur toutes les routes
router.use(isLoggedIn, isAdmin);

router.get("/", candidatureController.getAllCandidatures);

router.get("/:id", candidatureController.getCandidatureById);

router.post("/:id/accepter", candidatureController.accepterCandidature);

router.post("/:id/refuser", candidatureController.refuserCandidature);

export default router;
