import express from "express";
import * as authController from "../../controllers/web/authController.js";
import { validateLogin, handleValidationErrors } from "../../middlewares/validationMiddleware.js";

const router = express.Router();

//affichage formulaire login
router.get("/login", authController.showLoginForm);

//login admin
router.post("/login", validateLogin, handleValidationErrors, authController.loginWeb);

//deconnexion admin
router.get("/logout", authController.logoutWeb);

export default router;
