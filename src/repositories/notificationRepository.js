import Notification from "../models/notification.js";

export function findByUtilisateur(utilisateurId) {
  return Notification.find({ utilisateurId }).sort({ createdAt: -1 });
}
export function findById(id) {
  return Notification.findById(id);
}
export function createNotification(data) {
  return Notification.create(data);
}

export function markAsRead(id) {
  return Notification.findByIdAndUpdate(id, { lu: true }, { new: true });
}

export function countUnread(utilisateurId) {
  return Notification.countDocuments({
    utilisateurId,
    lu: false
  });
}
