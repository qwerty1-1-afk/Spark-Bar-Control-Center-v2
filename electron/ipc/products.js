const { ipcMain } = require("electron");

ipcMain.handle(

    "products:get",

    async()=>{

        const response=await fetch(

            "http://127.0.0.1:3000/api/control-center/inventory"

        );

        return response.json();

    }

);
