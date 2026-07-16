const ServerService = require("./ServerService");
const CloudflareService = require("./CloudflareService");

async function getStatus() {

    const server = await ServerService.getStatus();

    const tunnel = await CloudflareService.getStatus();

    let database = false;

    try {

        const response = await fetch(
            "http://127.0.0.1:3000/api/system-health",
            {
                cache: "no-store"
            }
        );

        if (response.ok) {

            const json = await response.json();

            database = json.success === true;

        }

    } catch {

        database = false;

    }

    return {

        server: server.running,

        state: server.state,

        managed: server.managed,

        pid: server.pid,

        tunnel: tunnel.running,

        database,

        users: 0,

        updated: new Date().toISOString()

    };

}

module.exports = {

    getStatus

};