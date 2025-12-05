import express from "express";
import * as authController from "../../controllers/mobile/authController.js";
import {
  validateRegister,
  validateLogin,
  handleValidationErrors
} from "../../middlewares/validationMiddleware.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Auth Mobile
 *   description: Authentification des utilisateurs mobiles
 */

/**
 * @swagger
 * /auth/mobile/register:
 *   post:
 *     summary: Inscription d'un utilisateur mobile
 *     tags: [Auth Mobile]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nom
 *               - prenom
 *               - email
 *               - motDePasse
 *             properties:
 *               nom:
 *                 type: string
 *                 example: Nour
 *               prenom:
 *                 type: string
 *                 example: Ghouila
 *               email:
 *                 type: string
 *                 example: nour@gmail.com
 *               motDePasse:
 *                 type: string
 *                 example: "123456"
 *     responses:
 *       201:
 *         description: Inscription réussie
 *       400:
 *         description: Erreurs de validation ou email déjà utilisé
 */
router.post(
  "/register",
  validateRegister,
  handleValidationErrors,
  authController.register
);


/**
 * @swagger
 * /auth/mobile/login:
 *   post:
 *     summary: Connexion d'un utilisateur mobile
 *     tags: [Auth Mobile]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - motDePasse
 *             properties:
 *               email:
 *                 type: string
 *                 example: nour@test.com
 *               motDePasse:
 *                 type: string
 *                 example: "123456"
 *     responses:
 *       200:
 *         description: Connexion réussie, token retourné
 *       400:
 *         description: Erreur dans les données ou erreur métier
 *       401:
 *         description: Identifiants incorrects
 */
router.post(
  "/login",
  validateLogin,
  handleValidationErrors,
  authController.login
);


/**
 * @swagger
 * /auth/mobile/logout:
 *   get:
 *     summary: Déconnexion utilisateur mobile
 *     tags: [Auth Mobile]
 *     responses:
 *       200:
 *         description: Déconnexion réussie
 */
router.get("/logout", authController.logout);

export default router;
