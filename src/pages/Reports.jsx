import { useEffect } from "react";

import ReportsStats from "../components/cards/ReportsStats";
import ReportsTable from "../components/tables/ReportsTable";

import { useReportsStore } from "../store/reportsStore";
import { loadReports } from "../controllers/reportsController";

export default function Reports() {

    const reports = useReportsStore(state => state.reports);
    const setReports = useReportsStore(state => state.setReports);

    useEffect(() => {

        loadReports(setReports);

    }, [setReports]);

    return (

        <>

            <div className="page-title">

                <h2>Reports</h2>

                <p>

                    View generated reports and analytics.

                </p>

            </div>

            <ReportsStats reports={reports} />

            <div className="dashboard-panel">

                <ReportsTable reports={reports} />

            </div>

        </>

    );

}