import express from "express";
import {
  creerCandidature,
  getAllCandidatures,
  getCandidatureById,
} from "../../controllers/mobile/candidatureController.js";

import {authenticate} from "../../middlewares/authenticateMiddleware.js";
import { authorize } from "../../middlewares/authorizeMiddleware.js";
import {
  validateCreerCandidature,
  handleValidationErrors
} from "../../middlewares/validationMiddleware.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Candidatures Mobile
 *   description: Gestion des candidatures (mobile)
 */

router.use(authenticate,authorize("Benevole"));

/**
 * @swagger
 * /candidatures/mobile:
 *   get:
 *     summary: Liste des candidatures du bénévole connecté
 *     tags: [Candidatures Mobile]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Liste des candidatures
 *       500:
 *         description: Erreur interne
 */
router.get("/",getAllCandidatures);

/**
 * @swagger
 * /candidatures/mobile/{id}:
 *   get:
 *     summary: Récupérer une candidature par ID
 *     tags: [Candidatures Mobile]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la candidature
 *     responses:
 *       200:
 *         description: Candidature trouvée
 *       400:
 *         description: Erreur — ID invalide ou non trouvée
 */
router.get("/:id",getCandidatureById);

/**
 * @swagger
 * /candidatures/mobile:
 *   post:
 *     summary: Créer une candidature
 *     tags: [Candidatures Mobile]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - utilisateurId
 *               - missionId
 *             properties:
 *               utilisateurId:
 *                 type: string
 *                 example: "692f7d6226b63ba78ec9f21e"
 *               missionId:
 *                 type: string
 *                 example: "653a09bfe7c214001fb88ae5"
 *     responses:
 *       201:
 *         description: Candidature créée avec succès
 *       400:
 *         description: Erreur de validation ou règle métier
 */
router.post("/", validateCreerCandidature, handleValidationErrors, creerCandidature);

export default router;
