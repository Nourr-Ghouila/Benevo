import express from "express";
import * as participationController from "../../controllers/mobile/participationController.js";
import {authenticate} from "../../middlewares/authenticateMiddleware.js";
import { authorize } from "../../middlewares/authorizeMiddleware.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Participations Mobile
 *   description: Gestion des participations (mobile)
 */

router.use(authenticate,authorize("Benevole"));

/**
 * @swagger
 * /participations/mobile:
 *   get:
 *     summary: Récupérer toutes les participations du bénévole connecté
 *     tags: [Participations Mobile]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Liste des participations
 *       500:
 *         description: Erreur interne du serveur
 */
router.get("/",participationController.getAllParticipationsMobile)

/**
 * @swagger
 * /participations/mobile/{id}:
 *   get:
 *     summary: Récupérer une participation par ID
 *     tags: [Participations Mobile]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la participation
 *     responses:
 *       200:
 *         description: Participation trouvée
 *       400:
 *         description: Erreur — ID invalide ou participation introuvable
 */
router.get("/:id", participationController.getParticipationByIdMobile);

export default router;
