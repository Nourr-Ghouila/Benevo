import express from "express";
const router = express.Router();
import { isLoggedIn, isAdmin } from "../../middlewares/isLoggedIn.js";
import { getDashboard } from "../../controllers/web/dashboardController.js";

router.use(isLoggedIn, isAdmin);

router.get("/", getDashboard);

export default router;
