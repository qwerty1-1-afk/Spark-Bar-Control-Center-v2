const { ipcMain } = require("electron");

ipcMain.handle(

    "settings:get",

    async()=>{

        try{

            const response=await fetch(

                "http://127.0.0.1:3000/api/control-center/settings"

            );

            if(!response.ok){

                throw new Error(

                    "Unable to load settings."

                );

            }

            return await response.json();

        }

        catch(error){

            console.error(error);

            return{

                success:false,

                settings:[]

            };

        }

    }

);
