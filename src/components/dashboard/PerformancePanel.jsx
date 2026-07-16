import {
    Users,
    Cpu,
    MemoryStick,
    Clock3
} from "lucide-react";

export default function PerformancePanel({ status, performance }) {

    const ramPercent = performance.memoryTotal
        ? Math.round(
              (performance.memoryUsed / performance.memoryTotal) * 100
          )
        : 0;

    return (

        <div className="dashboard-panel">

            <h3>Performance</h3>

            <div className="user-box">

                <Users size={60} />

                <h1>{status.users}</h1>

                <p>Active Users</p>

                <br />

                <p>

                    <Cpu size={16} />

                    {" "}

                    CPU Load : {performance.cpu}

                </p>

                <p>

                    <MemoryStick size={16} />

                    {" "}

                    RAM : {performance.memoryUsed} / {performance.memoryTotal} MB

                </p>

                <p>

                    RAM Usage : {ramPercent}%

                </p>

                <p>

                    Free RAM : {performance.memoryFree} MB

                </p>

                <p>

                    <Clock3 size={16} />

                    {" "}

                    Uptime : {performance.uptime} min

                </p>

            </div>

        </div>

    );

}