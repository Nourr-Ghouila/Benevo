import * as notificationService from "../../services/notificationService.js";

//nb notifs non lus
export const getUnreadCount = async (req, res) => {
  try {
    const userId = req.utilisateur._id;
    const count = await notificationService.countUnreadNotifications(userId);
    res.json({ nonLues: count });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

//toutes notifs
export const getNotifications = async (req, res) => {
  try {
    const userId = req.utilisateur._id;
    const list = await notificationService.getNotificationsForUser(userId);
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

//marquer notif read
export const markAsRead = async (req, res) => {
  try {
    const result = await notificationService.markNotificationAsRead(req.params.id);

    if (result.alreadyRead) {
      return res.status(200).json({
        message: "Notification déjà lue",
        notification: result.notification
      });
    }

    return res.status(200).json({
      message: "Notification marquée comme lue",
      notification: result.notification
    });

  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

