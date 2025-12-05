import express from "express";
import { authenticate } from "../../middlewares/authenticateMiddleware.js";
import { authorize } from "../../middlewares/authorizeMiddleware.js";
import {
  getUnreadCount,
  getNotifications,
  markAsRead
} from "../../controllers/mobile/notificationController.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Notifications Mobile
 *   description: Gestion des notifications (mobile)
 */

router.use(authenticate, authorize("Benevole"));

/**
 * @swagger
 * /notifications/mobile:
 *   get:
 *     summary: Récupérer toutes les notifications du bénévole
 *     tags: [Notifications Mobile]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Liste des notifications
 *       500:
 *         description: Erreur interne du serveur
 */
router.get("/", getNotifications);

/**
 * @swagger
 * /notifications/mobile/unread/count:
 *   get:
 *     summary: Récupérer le nombre de notifications non lues
 *     tags: [Notifications Mobile]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Nombre de notifications non lues
 *       500:
 *         description: Erreur interne du serveur
 */
router.get("/unread/count", getUnreadCount);

/**
 * @swagger
 * /notifications/mobile/{id}/lire:
 *   post:
 *     summary: Marquer une notification comme lue
 *     tags: [Notifications Mobile]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la notification
 *     responses:
 *       200:
 *         description: |
 *           OK — trois cas possibles :
 *             - Notification marquée comme lue
 *             - Notification déjà lue
 *             - Notification renvoyée dans les deux cas
 *       400:
 *         description: Erreur — ID invalide ou notification introuvable
 */
router.post("/:id/lire", markAsRead);

export default router;
