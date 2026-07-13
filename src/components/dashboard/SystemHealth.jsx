import{
Server,
Wifi,
Database,
HardDrive
}from"lucide-react";

export default function SystemHealth({status,performance}){

return(

<div className="dashboard-panel">

<h3>System Health</h3>

<div className="health-list">

<div>

<Server/>

<span>Server</span>

<strong>{status.server?"ONLINE":"OFFLINE"}</strong>

</div>

<div>

<Wifi/>

<span>Tunnel</span>

<strong>{status.tunnel?"CONNECTED":"DOWN"}</strong>

</div>

<div>

<Database/>

<span>Database</span>

<strong>{status.database?"HEALTHY":"ERROR"}</strong>

</div>

<div>

<HardDrive/>

<span>RAM Usage</span>

<strong>{performance.memoryUsed} MB</strong>

</div>

</div>

</div>

);

}
