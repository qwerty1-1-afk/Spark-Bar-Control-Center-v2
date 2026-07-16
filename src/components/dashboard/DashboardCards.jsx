import {
    Server,
    Wifi,
    Database,
    Users
} from "lucide-react";

import StatusCard from "../cards/StatusCard";

export default function DashboardCards({ status }) {

    const serverState = status.state || (status.server ? "RUNNING" : "STOPPED");

    const serverText = (() => {

        switch (serverState) {

            case "STARTING":
                return "STARTING";

            case "STOPPING":
                return "STOPPING";

            case "RUNNING":
                return "ONLINE";

            default:
                return "OFFLINE";

        }

    })();

    const serverStatus = serverState === "RUNNING"
        ? "online"
        : serverState === "STARTING"
        ? "warning"
        : "offline";

    return (

        <div className="cards-grid">

            <StatusCard
                title="Server"
                value={serverText}
                status={serverStatus}
                icon={<Server size={18} />}
            />

            <StatusCard
                title="Cloudflare"
                value={status.tunnel ? "CONNECTED" : "OFFLINE"}
                status={status.tunnel ? "online" : "offline"}
                icon={<Wifi size={18} />}
            />

            <StatusCard
                title="Database"
                value={status.database ? "HEALTHY" : "ERROR"}
                status={status.database ? "online" : "offline"}
                icon={<Database size={18} />}
            />

            <StatusCard
                title="Employees"
                value={status.users ?? 0}
                status="online"
                icon={<Users size={18} />}
            />

        </div>

    );

}