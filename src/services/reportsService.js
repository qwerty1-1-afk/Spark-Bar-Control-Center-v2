let reports = [

    {
        id: 1,
        title: "Daily Sales",
        type: "Sales",
        date: "2026-07-13",
        status: "Completed"
    },

    {
        id: 2,
        title: "Inventory Summary",
        type: "Inventory",
        date: "2026-07-13",
        status: "Completed"
    },

    {
        id: 3,
        title: "Staff Activity",
        type: "Staff",
        date: "2026-07-12",
        status: "Pending"
    }

];

export async function getReports() {

    return [...reports];

}

export async function createReport(report) {

    const created = {

        id: Date.now(),

        ...report

    };

    reports.push(created);

    return created;

}

export async function updateReport(id, updates) {

    reports = reports.map((report) =>
        report.id === id
            ? { ...report, ...updates }
            : report
    );

}

export async function deleteReport(id) {

    reports = reports.filter((report) => report.id !== id);

}