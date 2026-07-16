const { ipcMain } = require("electron");

ipcMain.handle(

    "notifications:get",

    async()=>{

        try{

            const response=await fetch(

                "http://127.0.0.1:3000/api/control-center/notifications"

            );

            if(!response.ok){

                throw new Error(

                    "Unable to load notifications."

                );

            }

            return await response.json();

        }

        catch(error){

            console.error(error);

            return{

                success:false,

                notifications:[]

            };

        }

    }

);
