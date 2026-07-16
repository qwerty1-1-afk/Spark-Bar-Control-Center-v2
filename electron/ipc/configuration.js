const { ipcMain }=require("electron");

const Service=require(

    "../services/ConfigurationService"

);

ipcMain.handle(

    "configuration:get",

    ()=>Service.getConfiguration()

);
