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

import StatusCard from "../components/cards/StatusCard";

const quickActions = [
    {
        icon: Server,
        title: "Start Server",
        action: () => window.spark?.startServer(),
        color: "#10b981"
    },
    {
        icon: Wifi,
        title: "Restart Tunnel",
        action: () => window.spark?.restartTunnel(),
        color: "#3b82f6"
    },
    {
        icon: Database,
        title: "Backup Database",
        action: () => window.spark?.backupDatabase(),
        color: "#f59e0b"
    },
    {
        icon: Shield,
        title: "Security Scan",
        action: () => alert("Coming Soon"),
        color: "#ef4444"
    }
];

const recentActivity = [
    "Server started successfully",
    "Cloudflare tunnel connected",
    "Inventory synchronized",
    "Backup completed",
    "3 users logged in",
    "Daily report generated"
];

export default function Dashboard(){

    return(

        <>

            <div className="page-title">

                <div>

                    <h2>Dashboard</h2>

                    <p>Spark Bar Professional Control Center</p>

                </div>

                <button
                    className="primary-btn"
                    onClick={()=>window.spark?.openSystem()}
                >

                    <ArrowUpRight size={18}/>

                    Open System

                </button>

            </div>

            <div className="cards-grid">

                <StatusCard title="Server" value="ONLINE"/>

                <StatusCard title="Cloudflare" value="CONNECTED"/>

                <StatusCard title="Database" value="HEALTHY"/>

                <StatusCard title="Employees" value="14"/>

            </div>

            <div className="dashboard-grid">

                <div className="dashboard-panel">

                    <h3>Quick Actions</h3>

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

                    <h3>System Health</h3>

                    <div className="health-list">

                        <div>

                            <Server/>

                            <span>Server Running</span>

                            <strong>100%</strong>

                        </div>

                        <div>

                            <Wifi/>

                            <span>Cloudflare</span>

                            <strong>Connected</strong>

                        </div>

                        <div>

                            <Database/>

                            <span>Database</span>

                            <strong>Healthy</strong>

                        </div>

                        <div>

                            <HardDrive/>

                            <span>Disk Usage</span>

                            <strong>42%</strong>

                        </div>

                    </div>

                </div>

            </div>

            <div className="dashboard-grid">

                <div className="dashboard-panel large-panel">

                    <h3>Live Activity</h3>

                    <div className="activity-list">

                        {

                            recentActivity.map((item,index)=>(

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

                <div className="dashboard-panel">

                    <h3>Active Users</h3>

                    <div className="user-box">

                        <Users size={60}/>

                        <h1>14</h1>

                        <p>Users currently registered</p>

                    </div>

                </div>

            </div>

        </>

    );

}