const {contextBridge,ipcRenderer}=require("electron");

contextBridge.exposeInMainWorld("spark",{

startServer:()=>ipcRenderer.invoke("server:start"),

stopServer:()=>ipcRenderer.invoke("server:stop"),

restartTunnel:()=>ipcRenderer.invoke("tunnel:restart"),

backupDatabase:()=>ipcRenderer.invoke("backup:create"),

openSystem:()=>ipcRenderer.invoke("system:open"),

getStatus:()=>ipcRenderer.invoke("system:status"),

getMachineInfo:()=>ipcRenderer.invoke("machine:info"),

getPerformance:()=>ipcRenderer.invoke("performance:get")

});
