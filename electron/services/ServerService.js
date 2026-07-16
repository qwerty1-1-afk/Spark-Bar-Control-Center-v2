const { spawn } = require("child_process");

const Config = require("./Config");
const ProcessManager = require("./ProcessManager");

let serverProcess = null;
let state = "STOPPED";

async function isRunning() {

    return await ProcessManager.isPortOpen(
        Config.serverPort
    );

}

async function getStatus() {

    return {

        running: await isRunning(),

        managed: serverProcess !== null,

        pid: serverProcess?.pid ?? null,

        state

    };

}

async function startServer() {

    if (state === "STARTING") {

        return {

            success: false,

            message: "Server already starting."

        };

    }

    if (await ProcessManager.waitForHealthyServer(1000)) {

        state = "RUNNING";

        return {

            success: true,

            alreadyRunning: true,

            managed: false

        };

    }

    state = "STARTING";

    serverProcess = spawn(

        "npm.cmd",

        [

            "run",

            Config.serverCommand

        ],

        {

            cwd: Config.projectPath,

            shell: true,

            windowsHide: false

        }

    );

    console.log(
        "Spark Bar System started. PID:",
        serverProcess.pid
    );

    serverProcess.stdout.on(
        "data",
        data => console.log("[Spark]", data.toString())
    );

    serverProcess.stderr.on(
        "data",
        data => console.error("[Spark]", data.toString())
    );

    const healthy = await ProcessManager.waitForHealthyServer(
        Config.healthTimeout
    );

    if (!healthy) {

        state = "STOPPED";

        throw new Error(
            "Spark Bar System failed health check."
        );

    }

    state = "RUNNING";

    serverProcess.once("exit", code => {

        console.log(
            "Spark Bar System exited:",
            code
        );

        serverProcess = null;

        state = "STOPPED";

    });

    return {

        success: true,

        managed: true

    };

}

async function stopServer() {

    if (!serverProcess) {

        return {

            success: false,

            message: "Server is not managed."

        };

    }

    state = "STOPPING";

    serverProcess.kill("SIGTERM");

    return {

        success: true

    };

}

async function restartServer() {

    if (serverProcess) {

        await stopServer();

        await new Promise(resolve => setTimeout(resolve, 2000));

    }

    return startServer();

}

module.exports = {

    startServer,

    stopServer,

    restartServer,

    getStatus

};