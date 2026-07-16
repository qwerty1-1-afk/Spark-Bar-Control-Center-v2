import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";

import DashboardCards from "../components/dashboard/DashboardCards";
import QuickActions from "../components/dashboard/QuickActions";
import SystemHealth from "../components/dashboard/SystemHealth";
import LiveActivity from "../components/dashboard/LiveActivity";
import PerformancePanel from "../components/dashboard/PerformancePanel";

export default function Dashboard() {

    const [status, setStatus] = useState({

        server: false,

        tunnel: false,

        database: false,

        users: 0,

        state: "STOPPED"

    });

    const [performance, setPerformance] = useState({

        cpu: 0,

        memoryUsed: 0,

        memoryTotal: 0,

        memoryFree: 0,

        uptime: 0

    });

    const [activity, setActivity] = useState([]);

    async function refresh() {

        try {

            const system = await window.spark.getStatus();

            setStatus(system);

        } catch (err) {

            console.error(err);

        }

        try {

            const result = await window.spark.getDashboard();

            if (!result.success) {

                throw new Error(result.error || "Dashboard unavailable");

            }

            const dashboard = result.dashboard;

            setStatus(previous => ({

                ...previous,

                database: dashboard.database.connected,

                users: dashboard.employees.active

            }));

            setPerformance({

                cpu: dashboard.machine.cpu,

                memoryUsed: dashboard.machine.memoryUsed,

                memoryTotal: dashboard.machine.memoryTotal,

                memoryFree: dashboard.machine.memoryFree,

                uptime: dashboard.server.uptime

            });

            setActivity([

                {

                    type: "success",

                    message: "Dashboard synchronized successfully.",

                    time: new Date().toLocaleTimeString()

                }

            ]);

        } catch (err) {

            console.error(err);

        }

    }

    useEffect(() => {

        refresh();

        const timer = setInterval(refresh, 3000);

        return () => clearInterval(timer);

    }, []);

    return (

        <>

            <div className="page-title">

                <div>

                    <h2>Dashboard</h2>

                    <p>Spark Bar Professional Control Center</p>

                </div>

                <button

                    className="primary-btn"

                    onClick={() => window.spark.openSystem()}

                >

                    <ArrowUpRight size={18} />

                    Open System

                </button>

            </div>

            <DashboardCards status={status} />

            <div className="dashboard-grid">

                <div className="dashboard-panel">

                    <h3>Server Control</h3>

                    <QuickActions />

                </div>

                <SystemHealth

                    status={status}

                    performance={performance}

                />

            </div>

            <div className="dashboard-grid">

                <LiveActivity items={activity} />

                <PerformancePanel

                    status={status}

                    performance={performance}

                />

            </div>

        </>

    );

}