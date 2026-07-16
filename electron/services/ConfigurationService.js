const Config=require("./Config");

async function getConfiguration(){

    return{

        success:true,

        configuration:Config

    };

}

module.exports={

    getConfiguration

};
