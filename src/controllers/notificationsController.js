import {

    getNotifications,

    createNotification,

    deleteNotification

} from "../services/notificationsService";

export async function loadNotifications(setNotifications) {

    const notifications = await getNotifications();

    setNotifications(notifications);

}

export async function createNewNotification(addNotification, notification) {

    const created = await createNotification(notification);

    addNotification(created);

}

export async function removeNotification(removeItem, notification) {

    await deleteNotification(notification.id);

    removeItem(notification.id);

}