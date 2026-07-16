import {

    getReports

} from "../services/reportsService";

export async function loadReports(setReports){

    const reports=await getReports();

    setReports(reports);

}

export async function createNewReport(){

    return false;

}

export async function editExistingReport(){

    return false;

}

export async function removeExistingReport(){

    return false;

}
