import express from "express";
import {authenticate} from "../../middlewares/authenticateMiddleware.js";
import { authorize } from "../../middlewares/authorizeMiddleware.js";
import { getMe } from "../../controllers/mobile/utilisateurController.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Utilisateur Mobile
 *   description: Gestion du profil utilisateur (mobile)
 */

router.use(authenticate,authorize("Benevole"));

/**
 * @swagger
 * /utilisateurs/mobile/me:
 *   get:
 *     summary: Récupérer les informations de l'utilisateur connecté
 *     tags: [Utilisateur Mobile]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Profil utilisateur récupéré avec succès
 *       404:
 *         description: Utilisateur non trouvé
 *       500:
 *         description: Erreur interne du serveur
 */
router.get("/me", getMe);

export default router;
