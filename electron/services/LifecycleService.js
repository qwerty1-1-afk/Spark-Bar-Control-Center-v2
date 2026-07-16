const ServerService = require("./ServerService");
const CloudflareService = require("./CloudflareService");
const ProcessManager = require("./ProcessManager");
const Config = require("./Config");

let monitor = null;

function start() {

    if (monitor) return;

    monitor = setInterval(async () => {

        try {

            const healthy = await ProcessManager.waitForHealthyServer(1000);

            if (!healthy) {

                const server = await ServerService.getStatus();

                if (

                    Config.autoRestartServer &&
                    !server.managed

                ) {

                    console.log("[Lifecycle] Spark Bar unhealthy. Restarting...");

                    await ServerService.restartServer();

                }

            }

            const tunnel = await CloudflareService.getStatus();

            if (

                Config.autoStartTunnel &&
                !tunnel.running

            ) {

                console.log("[Lifecycle] Starting Cloudflare Tunnel...");

                await CloudflareService.startTunnel();

            }

        } catch (err) {

            console.error("[Lifecycle]", err);

        }

    }, Config.monitorInterval);

}

function stop() {

    if (!monitor) return;

    clearInterval(monitor);

    monitor = null;

}

module.exports = {

    start,

    stop

};