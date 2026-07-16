module.exports = {

    projectPath: "C:\\spark-bar-system",

    serverCommand: "safe:lan:start",

    serverPort: 3000,

    serverHealthEndpoint: "http://127.0.0.1:3000/api/system-health",

    tunnelExecutable: "cloudflared",

    tunnelName: "sparkbar-system",

    backupFolder: "C:\\Spark-Bar-Backups",

    autoStartServer: true,

    autoRestartServer: true,

    autoStartTunnel: true,

    monitorInterval: 3000,

    healthTimeout: 120000,

    healthInterval: 2000

};
