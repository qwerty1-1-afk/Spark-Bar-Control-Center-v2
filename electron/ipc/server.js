const { ipcMain } = require("electron");

const ServerService = require(

    "../services/ServerService"

);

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