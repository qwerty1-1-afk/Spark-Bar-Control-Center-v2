const {ipcMain}=require("electron");
const BackupService=require("../services/BackupService");

ipcMain.handle(

"backup:create",

async()=>{

return await BackupService.createBackup();

}

);
