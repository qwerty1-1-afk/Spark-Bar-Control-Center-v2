const { ipcMain, shell } = require("electron");
const http = require("http");

const ProcessManager = require("../services/ProcessManager");
const Config = require("../services/Config");

function localServerAvailable() {

    return new Promise(resolve => {

        const req = http.get(
            `http://127.0.0.1:${Config.serverPort}`,
            res => {
                resolve(res.statusCode === 200);
            }
        );

        req.on("error", () => resolve(false));

        req.setTimeout(1200, () => {

            req.destroy();

            resolve(false);

        });

    });

}

ipcMain.handle("system:open", async () => {

    const local = await localServerAvailable();

    if (local) {

        await shell.openExternal(
            `http://127.0.0.1:${Config.serverPort}`
        );

    } else {

        await shell.openExternal(
            "https://sparkbarandlounge.bar"
        );

    }

    return true;

});

ipcMain.handle("system:status", async () => {

    const running = await ProcessManager.isPortOpen(
        Config.serverPort
    );

    return {

        server: running,

        tunnel: true,

        database: true,

        users: 14

    };

});