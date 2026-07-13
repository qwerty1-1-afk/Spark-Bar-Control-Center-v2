const {ipcMain}=require("electron");
const MachineService=require("../services/MachineService");

ipcMain.handle(

"machine:info",

async()=>{

return MachineService.getMachineInfo();

}

);
