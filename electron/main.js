const { app, BrowserWindow, dialog } = require("electron");
const path = require("path");

const BootService = require("./services/BootService");

require("./ipc/server");
require("./ipc/system");
require("./ipc/tunnel");
require("./ipc/backup");
require("./ipc/machine");
require("./ipc/performance");
require("./ipc/dashboard");
require("./ipc/products");
require("./ipc/users");

let win;

function createWindow() {

    win = new BrowserWindow({

        width: 1700,
        height: 950,

        minWidth: 1200,
        minHeight: 800,

        resizable: true,
        maximizable: true,
        minimizable: true,
        fullscreenable: true,

        autoHideMenuBar: true,

        title: "Spark Bar Control Center",

        show: false,

        webPreferences: {

            preload: path.join(__dirname, "preload.js"),

            contextIsolation: true,

            nodeIntegration: false

        }

    });

    win.loadURL("http://localhost:5173");

    win.once("ready-to-show", () => {

        win.show();

    });

}

async function startApplication() {

    try {

        await BootService.boot();

        createWindow();

    } catch (error) {

        console.error(error);

        dialog.showErrorBox(

            "Spark Bar Control Center",

            `Startup failed.\n\n${error.message || error}`

        );

        app.quit();

    }

}

app.whenReady().then(startApplication);

app.on("window-all-closed", () => {

    if (process.platform !== "darwin") {

        app.quit();

    }

});

require("./ipc/reports");
require("./ipc/notifications");
require("./ipc/settings");
