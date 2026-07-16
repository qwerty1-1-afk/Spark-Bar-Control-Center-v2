const fs=require("fs");
const path=require("path");

const logFile=path.join(

    __dirname,

    "..",

    "logs",

    "spark-control-center.log"

);

async function getLogs(){

    try{

        if(!fs.existsSync(logFile)){

            return{

                success:true,

                logs:[]

            };

        }

        const lines=fs.readFileSync(

            logFile,

            "utf8"

        )

        .split(/\r?\n/)

        .filter(Boolean)

        .reverse()

        .slice(0,500);

        return{

            success:true,

            logs:lines

        };

    }

    catch(error){

        return{

            success:false,

            logs:[],

            error:error.message

        };

    }

}

module.exports={

    getLogs

};
