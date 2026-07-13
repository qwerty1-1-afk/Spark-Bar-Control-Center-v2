import{Activity}from"lucide-react";

export default function LiveActivity({items}){

return(

<div className="dashboard-panel large-panel">

<h3>Live Activity</h3>

<div className="activity-list">

{

items.map((item,index)=>(

<div
key={index}
className="activity-row"
>

<Activity size={18}/>

<span>{item}</span>

</div>

))

}

</div>

</div>

);

}
