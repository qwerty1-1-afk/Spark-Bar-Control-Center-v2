const os=require("os");

const ServerService=require("./ServerService");
const CloudflareService=require("./CloudflareService");

async function getDiagnostics(){

    const server=await ServerService.getStatus();

    const tunnel=await CloudflareService.getStatus();

    return{

        success:true,

        diagnostics:{

            server,

            tunnel,

            hostname:os.hostname(),

            platform:os.platform(),

            release:os.release(),

            cpus:os.cpus().length,

            totalMemory:os.totalmem(),

            freeMemory:os.freemem(),

            uptime:os.uptime(),

            generated:new Date().toISOString()

        }

    };

}

module.exports={

    getDiagnostics

};
