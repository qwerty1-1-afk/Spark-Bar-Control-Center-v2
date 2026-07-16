const { ipcMain } = require("electron");

ipcMain.handle(

    "inventory:get",

    async () => {

        try {

            const response = await fetch(

                "http://127.0.0.1:3000/api/control-center/inventory"

            );

            if (!response.ok) {

                throw new Error(

                    `Gateway returned ${response.status}`

                );

            }

            return await response.json();

        } catch (error) {

            console.error(

                "Inventory Gateway:",

                error

            );

            return {

                success: false,

                inventory: [],

                error: error.message

            };

        }

    }

);
