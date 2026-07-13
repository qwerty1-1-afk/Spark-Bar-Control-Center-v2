const net = require("net");

function isPortOpen(port) {

    return new Promise(resolve => {

        const socket = new net.Socket();

        socket.setTimeout(800);

        socket.once("connect", () => {

            socket.destroy();

            resolve(true);

        });

        socket.once("timeout", () => {

            socket.destroy();

            resolve(false);

        });

        socket.once("error", () => {

            resolve(false);

        });

        socket.connect(port, "127.0.0.1");

    });

}

module.exports = {

    isPortOpen

};