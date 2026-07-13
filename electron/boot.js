const { app } = require("electron");
const BootService = require("./services/BootService");

app.whenReady().then(() => {

    BootService.boot();

});

app.on("before-quit", () => {

    BootService.shutdown();

});
