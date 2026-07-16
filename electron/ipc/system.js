const { ipcMain, shell } = require("electron");

const StatusService = require("../services/StatusService");

ipcMain.handle(

    "system:status",

    async () => {

        return await StatusService.getStatus();

    }

);

ipcMain.handle(

    "system:open",

    async () => {

        await shell.openExternal(

            "http://127.0.0.1:3000"

        );

        return true;

    }

);