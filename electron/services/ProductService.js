const API="http://127.0.0.1:3000";

async function request(path){

    const response=await fetch(API+path);

    if(!response.ok){

        throw new Error(await response.text());

    }

    return response.json();

}

async function getProducts(){

    return request(

        "/api/control-center/inventory"

    );

}

module.exports={

    getProducts

};
