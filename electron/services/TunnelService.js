const { exec } = require("child_process");

async function restartTunnel(){

    return new Promise(resolve=>{

        console.log("Restarting Cloudflare Tunnel...");

        exec(

            "taskkill /F /IM cloudflared.exe",

            ()=>{

                resolve({

                    success:true,

                    message:"Tunnel restart command completed."

                });

            }

        );

    });

}

module.exports={

    restartTunnel

};
