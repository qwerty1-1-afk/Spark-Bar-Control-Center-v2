const { app, BrowserWindow } = require("electron");
const path = require("path");

require("./boot");
require("./ipc/server");
require("./ipc/system");
require("./ipc/tunnel");
require("./ipc/backup");
require("./ipc/machine");
require("./ipc/performance");

let win;

function createWindow(){

    win=new BrowserWindow({

        width:1700,
        height:950,
        minWidth:1400,
        minHeight:850,
        autoHideMenuBar:true,
        title:"Spark Bar Control Center",

        webPreferences:{
            preload:path.join(__dirname,"preload.js"),
            contextIsolation:true,
            nodeIntegration:false
        }

    });

    win.loadURL("http://localhost:5173");

}

app.whenReady().then(createWindow);

app.on("window-all-closed",()=>{

    if(process.platform!=="darwin")
        app.quit();

});
