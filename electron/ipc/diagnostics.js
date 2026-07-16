const { ipcMain }=require("electron");

const Diagnostics=require("../services/DiagnosticsService");

ipcMain.handle(

    "diagnostics:get",

    ()=>Diagnostics.getDiagnostics()

);
