export async function getNotifications(){

    const response=await window.spark.getNotifications();

    return response.notifications ??

           response.data ??

           [];

}

export async function createNotification(){

    return false;

}

export async function deleteNotification(){

    return false;

}
