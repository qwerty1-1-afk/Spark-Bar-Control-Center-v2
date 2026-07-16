const { ipcMain } = require("electron");

ipcMain.handle(

    "users:get",

    async()=>{

        try{

            const response=await fetch(

                "http://127.0.0.1:3000/api/control-center/users"

            );

            if(!response.ok){

                throw new Error(

                    "Unable to load users."

                );

            }

            return await response.json();

        }

        catch(error){

            console.error(

                error

            );

            return{

                success:false,

                users:[]

            };

        }

    }

);
