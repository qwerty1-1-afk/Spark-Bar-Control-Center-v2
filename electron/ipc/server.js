const { ipcMain } = require("electron");

const ServerService = require("../services/ServerService");

ipcMain.handle(

    "server:start",

    async () => {

        return await ServerService.startServer();

    }

);

ipcMain.handle(

    "server:stop",

    async () => {

        return await ServerService.stopServer();

    }

);

ipcMain.handle(

    "server:restart",

    async () => {

        return await ServerService.restartServer();

    }

);

ipcMain.handle(

    "server:status",

    async () => {

        return await ServerService.getStatus();

    }

);