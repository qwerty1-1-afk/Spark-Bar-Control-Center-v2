let notifications = [

    {
        id: 1,
        title: "Low Stock",
        message: "Ice Cubes are running low.",
        type: "Warning"
    },

    {
        id: 2,
        title: "Backup Complete",
        message: "Daily backup finished successfully.",
        type: "Success"
    },

    {
        id: 3,
        title: "Failed Login",
        message: "Blocked login attempt detected.",
        type: "Security"
    }

];

export async function getNotifications() {

    return [...notifications];

}

export async function createNotification(notification) {

    const created = {

        id: Date.now(),

        ...notification

    };

    notifications.push(created);

    return created;

}

export async function deleteNotification(id) {

    notifications = notifications.filter(item => item.id !== id);

}