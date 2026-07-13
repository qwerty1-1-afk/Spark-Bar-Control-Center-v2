const { spawn } = require("child_process");
const path = require("path");
const Config = require("./Config");
const ProcessManager = require("./ProcessManager");

let serverProcess = null;

async function startServer() {

    const running = await ProcessManager.isPortOpen(
        Config.serverPort
    );

    if (running) {

        return {

            success: true,

            alreadyRunning: true,

            message: "Spark Bar server already running."

        };

    }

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

    serverProcess.stdout.on(

        "data",

        data => console.log(data.toString())

    );

    serverProcess.stderr.on(

        "data",

        data => console.log(data.toString())

    );

    serverProcess.on(

        "exit",

        code => {

            console.log(

                "Spark Server exited:",

                code

            );

            serverProcess = null;

        }

    );

    return {

        success: true,

        alreadyRunning: false,

        message: "Spark Bar server starting..."

    };

}

async function stopServer() {

    if (!serverProcess) {

        return {

            success: false,

            message: "No server started by Control Center."

        };

    }

    serverProcess.kill();

    serverProcess = null;

    return {

        success: true,

        message: "Spark Bar server stopped."

    };

}

module.exports = {

    startServer,

    stopServer

};