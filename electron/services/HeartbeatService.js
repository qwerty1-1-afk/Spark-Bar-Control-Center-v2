const StatusService=require("./StatusService");

setInterval(async()=>{

const s=await StatusService.getStatus();

console.log(
"[STATUS]",
JSON.stringify(s)
);

},5000);

module.exports={};
