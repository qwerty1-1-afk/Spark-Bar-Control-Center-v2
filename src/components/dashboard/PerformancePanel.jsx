import{Users}from"lucide-react";

export default function PerformancePanel({status,performance}){

return(

<div className="dashboard-panel">

<h3>Performance</h3>

<div className="user-box">

<Users size={60}/>

<h1>{status.users}</h1>

<p>Active Users</p>

<br/>

<p>CPU : {performance.cpu}</p>

<p>

RAM : {performance.memoryUsed} / {performance.memoryTotal} MB

</p>

<p>

Uptime : {performance.uptime} min

</p>

</div>

</div>

);

}
