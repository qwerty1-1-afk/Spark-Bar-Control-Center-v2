const { spawn } = require("child_process");

const Config = require("./Config");

let tunnelProcess = null;

async function getStatus() {

    return {

        running: tunnelProcess !== null,

        managed: tunnelProcess !== null,

        pid: tunnelProcess?.pid ?? null

    };

}

async function startTunnel() {

    if (tunnelProcess) {

        return {

            success: true,

            alreadyRunning: true

        };

    }

    tunnelProcess = spawn(

        Config.tunnelExecutable,

        [

            "tunnel",

            "run",

            Config.tunnelName

        ],

        {

            shell: true,

            windowsHide: false

        }

    );

    tunnelProcess.stdout.on(

        "data",

        data => console.log("[Tunnel]", data.toString())

    );

    tunnelProcess.stderr.on(

        "data",

        data => console.error("[Tunnel]", data.toString())

    );

    tunnelProcess.once(

        "exit",

        () => {

            tunnelProcess = null;

        }

    );

    return {

        success: true,

        managed: true

    };

}

async function stopTunnel() {

    if (!tunnelProcess) {

        return {

            success: false,

            message: "Tunnel is not running."

        };

    }

    tunnelProcess.kill("SIGTERM");

    tunnelProcess = null;

    return {

        success: true

    };

}

async function restartTunnel() {

    await stopTunnel();

    return startTunnel();

}

module.exports = {

    getStatus,

    startTunnel,

    stopTunnel,

    restartTunnel

};