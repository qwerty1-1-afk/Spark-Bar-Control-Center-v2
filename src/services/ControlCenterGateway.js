export const Gateway={

    dashboard(){
        return window.spark.getDashboard();
    },

    systemHealth(){
        return window.spark.getDashboard();
    },

    inventory(){
        return window.spark.getInventory();
    },

    users(){
        return window.spark.getUsers();
    },

    reports(){
        return window.spark.getReports();
    },

    notifications(){
        return window.spark.getNotifications();
    },

    settings(){
        return window.spark.getSettings();
    }

};
