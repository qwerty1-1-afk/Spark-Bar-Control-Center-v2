export async function getReports(){

    const response=await window.spark.getReports();

    return response.reports ??

           response.data ??

           [];

}

export async function createReport(){

    return false;

}

export async function updateReport(){

    return false;

}

export async function deleteReport(){

    return false;

}
