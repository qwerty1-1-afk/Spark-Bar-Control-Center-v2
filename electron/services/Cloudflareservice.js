const { spawn } = require("child_process");
const Config=require("./Config");

let processRef=null;

async function getStatus(){

    return{

        running:processRef!==null,

        managed:processRef!==null,

        pid:processRef?.pid??null

    };

}

async function startTunnel(){

    if(processRef){

        return{

            success:true,

            alreadyRunning:true

        };

    }

    processRef=spawn(

        Config.tunnelExecutable,

        [

            "tunnel",

            "run",

            Config.tunnelName

        ],

        {

            shell:true,

            windowsHide:true

        }

    );

    processRef.once("exit",()=>{

        processRef=null;

    });

    return{

        success:true

    };

}

async function stopTunnel(){

    if(processRef){

        processRef.kill();

        processRef=null;

    }

    return{

        success:true

    };

}

async function restartTunnel(){

    await stopTunnel();

    return startTunnel();

}

module.exports={

    getStatus,

    startTunnel,

    stopTunnel,

    restartTunnel

};
