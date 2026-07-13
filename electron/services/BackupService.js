const fs=require("fs");
const path=require("path");

async function createBackup(){

    const source="C:\\spark-bar-system\\prisma\\spark.db";

    const backupDir="C:\\Spark-Bar-Backups";

    if(!fs.existsSync(backupDir)){
        fs.mkdirSync(backupDir,{recursive:true});
    }

    const target=path.join(
        backupDir,
        "spark-"+Date.now()+".db"
    );

    fs.copyFileSync(source,target);

    return{
        success:true,
        file:target
    };

}

module.exports={
    createBackup
};
