const Config=require("./Config");
const ProcessManager=require("./ProcessManager");

async function getStatus(){

    const server=await ProcessManager.isPortOpen(
        Config.serverPort
    );

    return{

        server,

        tunnel:true,

        database:true,

        users:14,

        updated:new Date().toLocaleTimeString()

    };

}

module.exports={

    getStatus

};
