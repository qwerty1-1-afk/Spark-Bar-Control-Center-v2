import {

    getNotifications

} from "../services/notificationsService";

export async function loadNotifications(setNotifications){

    const notifications=await getNotifications();

    setNotifications(notifications);

}

export async function createNewNotification(){

    return false;

}

export async function removeNotification(){

    return false;

}
