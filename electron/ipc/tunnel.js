const {ipcMain}=require("electron");
const TunnelService=require("../services/TunnelService");

ipcMain.handle(

"tunnel:restart",

async()=>{

return await TunnelService.restartTunnel();

}

);
