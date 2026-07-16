const fs=require("fs");
const path=require("path");

const file=path.join(

    __dirname,

    "..",

    "window-state.json"

);

function load(){

    try{

        return JSON.parse(

            fs.readFileSync(file,"utf8")

        );

    }

    catch{

        return{

            width:1700,

            height:950,

            x:null,

            y:null

        };

    }

}

function save(win){

    if(!win)return;

    const bounds=win.getBounds();

    fs.writeFileSync(

        file,

        JSON.stringify(bounds,null,4)

    );

}

module.exports={

    load,

    save

};
