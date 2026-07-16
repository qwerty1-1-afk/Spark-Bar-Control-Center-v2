export async function getDiagnostics(){

    const response=

        await window.spark.getDiagnostics();

    return response.diagnostics??{};

}
