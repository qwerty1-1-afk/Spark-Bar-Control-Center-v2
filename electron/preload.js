const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("spark", {

    startServer:()=>ipcRenderer.invoke("server:start"),
    stopServer:()=>ipcRenderer.invoke("server:stop"),
    restartServer:()=>ipcRenderer.invoke("server:restart"),
    getServerStatus:()=>ipcRenderer.invoke("server:status"),

    startTunnel:()=>ipcRenderer.invoke("tunnel:start"),
    stopTunnel:()=>ipcRenderer.invoke("tunnel:stop"),
    restartTunnel:()=>ipcRenderer.invoke("tunnel:restart"),
    getTunnelStatus:()=>ipcRenderer.invoke("tunnel:status"),

    backupDatabase:()=>ipcRenderer.invoke("backup:create"),

    getBackups:()=>ipcRenderer.invoke("backups:get"),

    openSystem:()=>ipcRenderer.invoke("system:open"),

    getStatus:()=>ipcRenderer.invoke("system:status"),

    getMachineInfo:()=>ipcRenderer.invoke("machine:info"),

    getPerformance:()=>ipcRenderer.invoke("performance:get"),

    getDashboard:()=>ipcRenderer.invoke("dashboard:get"),

    getInventory:()=>ipcRenderer.invoke("inventory:get"),

    getUsers:()=>ipcRenderer.invoke("users:get"),

    getReports:()=>ipcRenderer.invoke("reports:get"),

    getNotifications:()=>ipcRenderer.invoke("notifications:get"),

    getSettings:()=>ipcRenderer.invoke("settings:get"),

    getLogs:()=>ipcRenderer.invoke("logs:get"),

    getConfiguration:()=>ipcRenderer.invoke("configuration:get"),

    getDiagnostics:()=>ipcRenderer.invoke("diagnostics:get")

});








