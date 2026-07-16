const { ipcMain }=require("electron");

const Service=require(

    "../services/BackupHistoryService"

);

ipcMain.handle(

    "backups:get",

    ()=>Service.getBackups()

);
