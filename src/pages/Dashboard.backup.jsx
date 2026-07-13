import {
    Server,
    Database,
    Wifi,
    Users,
    ArrowUpRight,
    HardDrive,
    Shield,
    Activity
} from "lucide-react";

import {
    useEffect,
    useState
} from "react";

import StatusCard from "../components/cards/StatusCard";

const recentActivity = [

    "Control Center Started",

    "Waiting for Spark Server...",

    "Monitoring Cloudflare...",

    "Monitoring Database..."

];

export default function Dashboard(){

    const [status,setStatus]=useState({

        server:false,

        tunnel:false,

        database:false,

        users:0

    });

    const [performance,setPerformance]=useState({

        cpu:0,

        memoryUsed:0,

        memoryTotal:0,

        uptime:0

    });

    async function refresh(){

        try{

            const s=await window.spark.getStatus();

            setStatus(s);

        }catch(err){

            console.log(err);

        }

        try{

            const p=await window.spark.getPerformance();

            setPerformance(p);

        }catch(err){

            console.log(err);

        }

    }

    useEffect(()=>{

        refresh();

        const timer=setInterval(

            refresh,

            5000

        );

        return()=>clearInterval(timer);

    },[]);

    const quickActions=[

        {

            icon:Server,

            title:"Start Server",

            action:()=>window.spark.startServer(),

            color:"#10b981"

        },

        {

            icon:Wifi,

            title:"Restart Tunnel",

            action:()=>window.spark.restartTunnel(),

            color:"#3b82f6"

        },

        {

            icon:Database,

            title:"Backup Database",

            action:()=>window.spark.backupDatabase(),

            color:"#f59e0b"

        },

        {

            icon:Shield,

            title:"Security Scan",

            action:()=>alert("Coming Soon"),

            color:"#ef4444"

        }

    ];

    return(

        <>

            <div className="page-title">

                <div>

                    <h2>

                        Dashboard

                    </h2>

                    <p>

                        Spark Bar Professional Control Center

                    </p>

                </div>

                <button

                    className="primary-btn"

                    onClick={()=>window.spark.openSystem()}

                >

                    <ArrowUpRight size={18}/>

                    Open System

                </button>

            </div>

            <div className="cards-grid">

                <StatusCard

                    title="Server"

                    value={

                        status.server

                        ?"ONLINE"

                        :"OFFLINE"

                    }

                    status={

                        status.server

                        ?"online"

                        :"offline"

                    }

                    icon={<Server size={18}/>}

                />                <StatusCard

                    title="Cloudflare"

                    value={

                        status.tunnel

                        ?"CONNECTED"

                        :"OFFLINE"

                    }

                    status={

                        status.tunnel

                        ?"online"

                        :"offline"

                    }

                    icon={<Wifi size={18}/>}

                />

                <StatusCard

                    title="Database"

                    value={

                        status.database

                        ?"HEALTHY"

                        :"ERROR"

                    }

                    status={

                        status.database

                        ?"online"

                        :"offline"

                    }

                    icon={<Database size={18}/>}

                />

                <StatusCard

                    title="Employees"

                    value={status.users}

                    status="online"

                    icon={<Users size={18}/>}

                />

            </div>

            <div className="dashboard-grid">

                <div className="dashboard-panel">

                    <h3>

                        Quick Actions

                    </h3>

                    <div className="quick-grid">

                        {

                            quickActions.map(item=>{

                                const Icon=item.icon;

                                return(

                                    <button

                                        key={item.title}

                                        className="quick-action"

                                        onClick={item.action}

                                    >

                                        <Icon

                                            size={34}

                                            color={item.color}

                                        />

                                        <span>

                                            {item.title}

                                        </span>

                                    </button>

                                );

                            })

                        }

                    </div>

                </div>

                <div className="dashboard-panel">

                    <h3>

                        System Health

                    </h3>

                    <div className="health-list">

                        <div>

                            <Server/>

                            <span>

                                Server

                            </span>

                            <strong>

                                {

                                    status.server

                                    ?"ONLINE"

                                    :"OFFLINE"

                                }

                            </strong>

                        </div>

                        <div>

                            <Wifi/>

                            <span>

                                Tunnel

                            </span>

                            <strong>

                                {

                                    status.tunnel

                                    ?"CONNECTED"

                                    :"DOWN"

                                }

                            </strong>

                        </div>

                        <div>

                            <Database/>

                            <span>

                                Database

                            </span>

                            <strong>

                                {

                                    status.database

                                    ?"HEALTHY"

                                    :"ERROR"

                                }

                            </strong>

                        </div>

                        <div>

                            <HardDrive/>

                            <span>

                                RAM Usage

                            </span>

                            <strong>

                                {

                                    performance.memoryUsed

                                } MB

                            </strong>

                        </div>

                    </div>

                </div>

            </div>            <div className="dashboard-grid">

                <div className="dashboard-panel large-panel">

                    <h3>

                        Live Activity

                    </h3>

                    <div className="activity-list">

                        {

                            recentActivity.map(

                                (item,index)=>(

                                    <div

                                        key={index}

                                        className="activity-row"

                                    >

                                        <Activity size={18}/>

                                        <span>

                                            {item}

                                        </span>

                                    </div>

                                )

                            )

                        }

                    </div>

                </div>

                <div className="dashboard-panel">

                    <h3>

                        Performance

                    </h3>

                    <div className="user-box">

                        <Users size={60}/>

                        <h1>

                            {status.users}

                        </h1>

                        <p>

                            Active Users

                        </p>

                        <br/>

                        <p>

                            CPU : {

                                performance.cpu

                            }

                        </p>

                        <p>

                            RAM : {

                                performance.memoryUsed

                            } / {

                                performance.memoryTotal

                            } MB

                        </p>

                        <p>

                            Uptime : {

                                performance.uptime

                            } min

                        </p>

                    </div>

                </div>

            </div>

        </>

    );

}