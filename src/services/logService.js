export async function getLogs(){

    const response=await window.spark.getLogs();

    return response.logs ?? [];

}
