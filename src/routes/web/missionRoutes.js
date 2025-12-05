import express from "express";
import { isLoggedIn, isAdmin } from "../../middlewares/isLoggedIn.js";
import * as missionController from "../../controllers/web/missionController.js";

import {
  validateMission,
  handleValidationErrors
} from "../../middlewares/validationMiddleware.js";

const router = express.Router();

router.use(isLoggedIn, isAdmin);
console.log("isLoggedIn =", isLoggedIn);
console.log("isAdmin =", isAdmin);


router.get("/", missionController.getAllMissions);

router.get("/create", missionController.showCreateMissionForm);


router.post("/create", validateMission, handleValidationErrors, missionController.createMission);
router.post("/:id/changer-statut", missionController.changerStatut);


router.put("/:id", validateMission, handleValidationErrors, missionController.updateMission);
router.get("/:id/edit", missionController.showEditMissionForm);
router.get("/:id",missionController.getMissionById);

router.delete("/:id", missionController.deleteMission);

export default router;
