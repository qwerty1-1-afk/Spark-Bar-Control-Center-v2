import { useEffect } from "react";

import BackupsStats from "../components/cards/BackupsStats";
import BackupsTable from "../components/tables/BackupsTable";

import { useBackupsStore } from "../store/backupsStore";
import { loadBackups } from "../controllers/backupsController";

export default function Backups() {

    const backups = useBackupsStore(state => state.backups);
    const setBackups = useBackupsStore(state => state.setBackups);

    useEffect(() => {

        loadBackups(setBackups);

    }, [setBackups]);

    return (

        <>

            <div className="page-title">

                <h2>

                    Backup Manager

                </h2>

                <p>

                    Monitor and manage system backups.

                </p>

            </div>

            <BackupsStats backups={backups} />

            <div className="dashboard-panel">

                <BackupsTable backups={backups} />

            </div>

        </>

    );

}