export async function getSettings(){

    const response=await window.spark.getSettings();

    return response.settings ??

           response.data ??

           [];

}

export async function saveSetting(){

    return false;

}
