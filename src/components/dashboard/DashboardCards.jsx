import {
    Server,
    Wifi,
    Database,
    Users
} from "lucide-react";

import StatusCard from "../cards/StatusCard";

export default function DashboardCards({status}){

    return(

        <div className="cards-grid">

            <StatusCard
                title="Server"
                value={status.server?"ONLINE":"OFFLINE"}
                status={status.server?"online":"offline"}
                icon={<Server size={18}/>}
            />

            <StatusCard
                title="Cloudflare"
                value={status.tunnel?"CONNECTED":"OFFLINE"}
                status={status.tunnel?"online":"offline"}
                icon={<Wifi size={18}/>}
            />

            <StatusCard
                title="Database"
                value={status.database?"HEALTHY":"ERROR"}
                status={status.database?"online":"offline"}
                icon={<Database size={18}/>}
            />

            <StatusCard
                title="Employees"
                value={status.users}
                status="online"
                icon={<Users size={18}/>}
            />

        </div>

    );

}
