const fs=require("fs");
const path=require("path");

const logDir=path.join(__dirname,"..","logs");

if(!fs.existsSync(logDir)){
    fs.mkdirSync(logDir,{recursive:true});
}

const logFile=path.join(logDir,"spark-control-center.log");

function write(level,message){

    const line=`[${new Date().toISOString()}] [${level}] ${message}\n`;

    fs.appendFileSync(logFile,line);

    console.log(line.trim());

}

module.exports={

    info:(msg)=>write("INFO",msg),

    warn:(msg)=>write("WARN",msg),

    error:(msg)=>write("ERROR",msg)

};
