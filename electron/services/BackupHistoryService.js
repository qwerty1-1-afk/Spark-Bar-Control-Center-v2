const fs=require("fs");
const path=require("path");

const folder="C:\\Spark-Bar-Backups";

async function getBackups(){

    try{

        if(!fs.existsSync(folder)){

            return{

                success:true,

                backups:[]

            };

        }

        const backups=fs.readdirSync(folder)

        .map(name=>{

            const full=path.join(folder,name);

            const stat=fs.statSync(full);

            return{

                name,

                size:stat.size,

                modified:stat.mtime

            };

        })

        .sort((a,b)=>

            b.modified-a.modified

        );

        return{

            success:true,

            backups

        };

    }

    catch(error){

        return{

            success:false,

            backups:[],

            error:error.message

        };

    }

}

module.exports={

    getBackups

};
