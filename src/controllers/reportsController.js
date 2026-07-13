import {

    getReports,

    createReport,

    updateReport,

    deleteReport

} from "../services/reportsService";

export async function loadReports(setReports) {

    const reports = await getReports();

    setReports(reports);

}

export async function createNewReport(addReport, report) {

    const created = await createReport(report);

    addReport(created);

}

export async function editExistingReport(updateStoreReport, report, updates) {

    await updateReport(report.id, updates);

    updateStoreReport({

        ...report,

        ...updates

    });

}

export async function removeExistingReport(removeReport, report) {

    await deleteReport(report.id);

    removeReport(report.id);

}