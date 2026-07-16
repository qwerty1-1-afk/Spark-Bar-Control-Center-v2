const net = require("net");

function sleep(ms) {

    return new Promise(resolve => setTimeout(resolve, ms));

}

function isPortOpen(port) {

    return new Promise(resolve => {

        const socket = new net.Socket();

        let finished = false;

        function done(result) {

            if (finished) return;

            finished = true;

            socket.destroy();

            resolve(result);

        }

        socket.setTimeout(1000);

        socket.once("connect", () => done(true));

        socket.once("timeout", () => done(false));

        socket.once("error", () => done(false));

        socket.connect(port, "127.0.0.1");

    });

}

async function waitForHealthyServer(timeout = 120000) {

    const end = Date.now() + timeout;

    while (Date.now() < end) {

        try {

            const response = await fetch(
                "http://127.0.0.1:3000/api/system-health",
                {
                    cache: "no-store"
                }
            );

            if (response.ok) {

                const json = await response.json();

                if (json.success) {

                    return true;

                }

            }

        } catch {

        }

        await sleep(2000);

    }

    return false;

}

module.exports = {

    isPortOpen,

    waitForHealthyServer

};