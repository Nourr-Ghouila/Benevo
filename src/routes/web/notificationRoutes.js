import express from "express";
import { isLoggedIn, isAdmin } from "../../middlewares/isLoggedIn.js";
import {
  getNotifications,
  getUnreadCount,
  markAsRead
} from "../../controllers/web/notificationController.js";

const router = express.Router();

// utilisée dans header pour nb notifs non lues
router.get("/unread/count", getUnreadCount);
router.use(isLoggedIn, isAdmin);

//page notifs
router.get("/", getNotifications);

//marquer notif lue
router.post("/:id/lire", markAsRead);

export default router;
