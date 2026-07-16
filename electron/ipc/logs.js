const { ipcMain } = require("electron");

const LogService=require(

    "../services/LogService"

);

ipcMain.handle(

    "logs:get",

    ()=>LogService.getLogs()

);
