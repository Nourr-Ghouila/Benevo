import express from "express";
import * as missionController from "../../controllers/mobile/missionController.js";
import {authenticate} from "../../middlewares/authenticateMiddleware.js";
import { authorize } from "../../middlewares/authorizeMiddleware.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Missions Mobile
 *   description: Gestion des missions (mobile)
 */

router.use(authenticate,authorize("Benevole"));

/**
 * @swagger
 * /missions/mobile:
 *   get:
 *     summary: Récupérer toutes les missions visibles par le bénévole
 *     tags: [Missions Mobile]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Liste des missions
 *       500:
 *         description: Erreur interne du serveur
 */
router.get("/", missionController.getAllMissions);

/**
 * @swagger
 * /missions/mobile/{id}:
 *   get:
 *     summary: Récupérer une mission par ID
 *     tags: [Missions Mobile]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la mission
 *     responses:
 *       200:
 *         description: Mission trouvée
 *       404:
 *         description: Mission non trouvée
 *       500:
 *         description: Erreur interne du serveur
 */
router.get("/:id", missionController.getMissionById);

export default router;
