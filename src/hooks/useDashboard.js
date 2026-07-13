import{

useEffect,

useState

}from"react";

import{

getDashboardData

}from"../services/dashboardService";

export default function useDashboard(){

const[state,setState]=useState({

status:{

server:false,

tunnel:false,

database:false,

users:0

},

performance:{

cpu:0,

memoryUsed:0,

memoryTotal:0,

uptime:0

}

});

async function refresh(){

const data=await getDashboardData();

setState(data);

}

useEffect(()=>{

refresh();

const timer=setInterval(refresh,5000);

return()=>clearInterval(timer);

},[]);

return{

...state,

refresh

};

}
