const { ipcMain } = require("electron");

ipcMain.handle("dashboard:get", async () => {
    try {
        const response = await fetch(
            "http://127.0.0.1:3000/api/control-center/dashboard"
        );

        if (!response.ok) {
            throw new Error(
                `Gateway returned ${response.status}`
            );
        }

        return await response.json();

    } catch (error) {

        console.error("Dashboard Gateway:", error);

        return {
            success: false,
            error: error.message
        };
    }
});