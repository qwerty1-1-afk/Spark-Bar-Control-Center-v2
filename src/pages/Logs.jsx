import { useEffect,useState } from "react";

import { getLogs } from "../services/logService";

export default function Logs(){

    const [logs,setLogs]=useState([]);

    useEffect(()=>{

        async function load(){

            setLogs(

                await getLogs()

            );

        }

        load();

        const timer=setInterval(

            load,

            3000

        );

        return()=>clearInterval(timer);

    },[]);

    return(

        <div className="dashboard-panel">

            <h2>

                Live System Logs

            </h2>

            <pre

                style={{

                    maxHeight:"700px",

                    overflow:"auto"

                }}

            >

                {logs.join("\n")}

            </pre>

        </div>

    );

}
