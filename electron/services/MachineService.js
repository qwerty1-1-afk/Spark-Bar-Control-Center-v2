const os=require("os");

function getMachineInfo(){

return{

computer:os.hostname(),

platform:os.platform(),

arch:os.arch(),

cpus:os.cpus().length,

memory:Math.round(os.totalmem()/1024/1024/1024)+" GB",

uptime:Math.round(os.uptime()/60)+" min"

};

}

module.exports={

getMachineInfo

};
