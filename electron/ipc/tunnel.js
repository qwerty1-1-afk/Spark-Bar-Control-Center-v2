const { ipcMain } = require("electron");

const Tunnel = require("../services/CloudflareService");

ipcMain.handle(

    "tunnel:start",

    () => Tunnel.startTunnel()

);

ipcMain.handle(

    "tunnel:stop",

    () => Tunnel.stopTunnel()

);

ipcMain.handle(

    "tunnel:restart",

    () => Tunnel.restartTunnel()

);

ipcMain.handle(

    "tunnel:status",

    () => Tunnel.getStatus()

);