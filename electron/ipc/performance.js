const {ipcMain}=require("electron");
const PerformanceService=require("../services/PerformanceService");

ipcMain.handle(

"performance:get",

async()=>{

return PerformanceService.getPerformance();

}

);
