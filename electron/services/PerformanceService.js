const os=require("os");

function getPerformance(){

const total=Math.round(os.totalmem()/1024/1024);

const free=Math.round(os.freemem()/1024/1024);

return{

cpu:os.loadavg()[0],

memoryTotal:total,

memoryUsed:total-free,

memoryFree:free,

uptime:Math.round(os.uptime()/60)

};

}

module.exports={

getPerformance

};
