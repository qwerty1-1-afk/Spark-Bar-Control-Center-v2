import {
    Server,
    HardDrive,
    CircleCheck,
    CircleX,
    LoaderCircle,
    Clock3
} from "lucide-react";

export default function SystemHealth({ status, performance }) {

    const serverState = status.state || (status.server ? "RUNNING" : "STOPPED");

    const serverText =
        serverState === "RUNNING"
            ? "ONLINE"
            : serverState === "STARTING"
            ? "STARTING"
            : serverState === "STOPPING"
            ? "STOPPING"
            : "OFFLINE";

    return (

        <div className="dashboard-panel">

            <h3>System Health</h3>

            <div className="health-list">

                <div>

                    {

                        serverState === "STARTING" ||

                        serverState === "STOPPING"

                            ? <LoaderCircle className="spin" />

                            : <Server />

                    }

                    <span>Server</span>

                    <strong>{serverText}</strong>

                </div>

                <div>

                    {

                        status.tunnel

                            ? <CircleCheck />

                            : <CircleX />

                    }

                    <span>Cloudflare Tunnel</span>

                    <strong>

                        {status.tunnel ? "CONNECTED" : "DOWN"}

                    </strong>

                </div>

                <div>

                    {

                        status.database

                            ? <CircleCheck />

                            : <CircleX />

                    }

                    <span>Database</span>

                    <strong>

                        {status.database ? "HEALTHY" : "ERROR"}

                    </strong>

                </div>

                <div>

                    <HardDrive />

                    <span>RAM Usage</span>

                    <strong>

                        {performance.memoryUsed} / {performance.memoryTotal} MB

                    </strong>

                </div>

                <div>

                    <Clock3 />

                    <span>System Uptime</span>

                    <strong>

                        {performance.uptime} min

                    </strong>

                </div>

            </div>

        </div>

    );

}