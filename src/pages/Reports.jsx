import { useEffect } from "react";

import ReportsStats from "../components/cards/ReportsStats";
import ReportsTable from "../components/tables/ReportsTable";

import { loadReports } from "../controllers/reportsController";
import { useReportsStore } from "../store/reportsStore";

export default function Reports(){

    const reports=useReportsStore(

        state=>state.reports

    );

    const setReports=useReportsStore(

        state=>state.setReports

    );

    useEffect(()=>{

        loadReports(

            setReports

        );

    },[setReports]);

    return(

        <>

            <div className="page-title">

                <h2>

                    Reports Monitor

                </h2>

                <p>

                    Live reports from Spark Bar System

                </p>

            </div>

            <ReportsStats reports={reports}/>

            <div className="dashboard-panel">

                <ReportsTable reports={reports}/>

            </div>

        </>

    );

}
