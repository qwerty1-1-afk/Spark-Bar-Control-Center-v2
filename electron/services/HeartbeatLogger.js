const fs=require("fs");
const path=require("path");

const dir=path.join(__dirname,"..","logs");

if(!fs.existsSync(dir))
fs.mkdirSync(dir,{recursive:true});

const file=path.join(dir,"heartbeat.log");

module.exports.log=function(msg){

fs.appendFileSync(

file,

new Date().toISOString()+" "+msg+"\n"

);

};
