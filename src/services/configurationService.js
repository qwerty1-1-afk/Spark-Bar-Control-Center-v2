export async function getConfiguration(){

    const response=

        await window.spark.getConfiguration();

    return response.configuration??{};

}
