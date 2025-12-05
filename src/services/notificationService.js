import * as notificationRepository from "../repositories/notificationRepository.js";

//recuperer notifications pour un utilisateur
export function getNotificationsForUser(utilisateurId) {
  return notificationRepository.findByUtilisateur(utilisateurId);
}

export async function markNotificationAsRead(id) {
  const notif = await notificationRepository.findById(id);

  if (!notif) {
    throw new Error("Notification introuvable");
  }

  // déja lue pas besoin de mettre à jour dans bd
  if (notif.lu == true) {
    return {
      alreadyRead: true,
      notification: notif
    };
  }

  // Sinon on la marque comme lue
  const updated = await notificationRepository.markAsRead(id);

  return {
    alreadyRead: false,
    notification: updated
  };
}

//créer une notification
export function createNotification(data) {

  return notificationRepository.createNotification({
    lu: false,
    ...data
  });
  
}
//compter notifs non lues
export function countUnreadNotifications(utilisateurId) {
  return notificationRepository.countUnread(utilisateurId);
}
