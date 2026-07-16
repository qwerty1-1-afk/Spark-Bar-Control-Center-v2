const Logger = require("./Logger");

const LifecycleService = require("./LifecycleService");
const ServerService = require("./ServerService");
const Config = require("./Config");

async function sleep(ms) {

    return new Promise(resolve => setTimeout(resolve, ms));

}

async function waitForHealth() {

    const timeout = Date.now() + 120000;

    while (Date.now() < timeout) {

        try {

            const response = await fetch(
                "http://127.0.0.1:3000/api/system-health",
                {
                    cache: "no-store"
                }
            );

            if (response.ok) {

                const data = await response.json();

                if (data.success) {

                    Logger.info("Spark Bar System Healthy.");

                    return;

                }

            }

        } catch {

            // still starting

        }

        Logger.info("Waiting for Spark Bar System...");

        await sleep(2000);

    }

    throw new Error(
        "Spark Bar System did not become healthy within 2 minutes."
    );

}

async function boot() {

    Logger.info("Spark Control Center Started");

    Logger.info("Checking Spark Bar System...");

    if (Config.autoStartServer) {

        await ServerService.startServer();

    }

    await waitForHealth();

    LifecycleService.start();

    Logger.info("Boot Successful");

}

function shutdown() {

    LifecycleService.stop();

    Logger.info("Spark Control Center Stopped");

}

module.exports = {

    boot,

    shutdown

};