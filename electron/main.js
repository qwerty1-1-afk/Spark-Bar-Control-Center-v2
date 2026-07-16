const {

    app,

    BrowserWindow,

    dialog,

    Tray,

    Menu,

    nativeImage

}=require("electron");

const path=require("path");

const BootService=require("./services/BootService");
const WindowState=require("./services/WindowState");

require("./ipc/server");
require("./ipc/system");
require("./ipc/tunnel");
require("./ipc/backup");
require("./ipc/machine");
require("./ipc/performance");
require("./ipc/dashboard");
require("./ipc/products");
require("./ipc/users");
require("./ipc/reports");
require("./ipc/notifications");
require("./ipc/settings");

let win;
let tray;

const gotLock=app.requestSingleInstanceLock();

if(!gotLock){

    app.quit();

}

function createTray(){

    if(tray)return;

    tray=new Tray(

        nativeImage.createEmpty()

    );

    tray.setToolTip(

        "Spark Bar Control Center"

    );

    tray.setContextMenu(

        Menu.buildFromTemplate([

            {

                label:"Open",

                click(){

                    if(win){

                        win.show();

                        win.focus();

                    }

                }

            },

            {

                type:"separator"

            },

            {

                label:"Exit",

                click(){

                    app.isQuitting=true;

                    app.quit();

                }

            }

        ])

    );

    tray.on("double-click",()=>{

        if(win){

            win.show();

            win.focus();

        }

    });

}

function createWindow(){

    const state=WindowState.load();

    win=new BrowserWindow({

        x:state.x,

        y:state.y,

        width:state.width,

        height:state.height,

        minWidth:1200,

        minHeight:800,

        resizable:true,

        maximizable:true,

        minimizable:true,

        fullscreenable:true,

        autoHideMenuBar:true,

        title:"Spark Bar Control Center",

        show:false,

        webPreferences:{

            preload:path.join(

                __dirname,

                "preload.js"

            ),

            contextIsolation:true,

            nodeIntegration:false

        }

    });

    win.loadURL(

        "http://localhost:5173"

    );

    win.once(

        "ready-to-show",

        ()=>win.show()

    );

    win.on(

        "resize",

        ()=>WindowState.save(win)

    );

    win.on(

        "move",

        ()=>WindowState.save(win)

    );

    win.on(

        "close",

        event=>{

            if(!app.isQuitting){

                event.preventDefault();

                win.hide();

            }

        }

    );

}

async function startApplication(){

    try{

        await BootService.boot();

        createTray();

        createWindow();

    }

    catch(error){

        dialog.showErrorBox(

            "Spark Bar Control Center",

            error.message||String(error)

        );

        app.quit();

    }

}

app.whenReady().then(

    startApplication

);

app.on(

    "second-instance",

    ()=>{

        if(win){

            win.show();

            win.focus();

        }

    }

);

app.on(

    "before-quit",

    ()=>{

        app.isQuitting=true;

    }

);

app.on(

    "window-all-closed",

    ()=>{}

);
require("./ipc/logs");
require("./ipc/backups");
require("./ipc/backups");
require("./ipc/configuration");
require("./ipc/diagnostics");
