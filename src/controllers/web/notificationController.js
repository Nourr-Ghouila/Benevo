import * as notificationService from "../../services/notificationService.js";

//nb notifs non lues
export const getUnreadCount = async (req, res) => {
  try {
    //si admin non connecté=0
    if (!req.session || !req.session.user) {
      return res.json({ count: 0 });
    }

    const adminId = req.session.user._id;
    const count = await notificationService.countUnreadNotifications(adminId);

    return res.json({ count });

  } catch (err) {
    return res.json({ count: 0 });
  }
};


//afficher toutes notifs
export const getNotifications = async (req, res) => {
  try {
    if (!req.session || !req.session.user) {
      return res.redirect("/auth/web/login");
    }

    const adminId = req.session.user._id;

    const notifications = await notificationService.getNotificationsForUser(adminId);
    const unreadCount = await notificationService.countUnreadNotifications(adminId);

    return res.render("notifications/notificationsList", {
      title: "Notifications",
      notifications,
      unreadCount
    });

  } catch (err) {
    return res.status(500).render("error", { message: err.message });
  }
};


//marquer notif lue
export const markAsRead = async (req, res) => {
  try {
    if (!req.session || !req.session.user) {
      return res.redirect("/auth/web/login");
    }

    await notificationService.markNotificationAsRead(req.params.id);

    return res.redirect("/notifications");

  } catch (err) {
    return res.status(400).render("error", { message: err.message });
  }
};
