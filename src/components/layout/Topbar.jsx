import {

    Bell,

    Search,

    Wifi,

    Server,

    Database

} from "lucide-react";

import {

    useEffect,

    useState

} from "react";

export default function Topbar(){

    const [status,setStatus]=useState({

        server:false,

        tunnel:false,

        database:false

    });

    useEffect(()=>{

        async function load(){

            const s=await window.spark.getStatus();

            setStatus(s);

        }

        load();

        const timer=setInterval(load,5000);

        return()=>clearInterval(timer);

    },[]);

    return(

        <header className="topbar">

            <div className="top-left">

                <h1>

                    Spark Bar Control Center

                </h1>

            </div>

            <div className="search-box">

                <Search size={18}/>

                <input

                    placeholder="Search anything..."

                />

            </div>

            <div className="status-icons">

                <div className="status-pill">

                    <Server size={16}/>

                    {

                        status.server

                        ?"ONLINE"

                        :"OFFLINE"

                    }

                </div>

                <div className="status-pill">

                    <Wifi size={16}/>

                    {

                        status.tunnel

                        ?"CONNECTED"

                        :"DOWN"

                    }

                </div>

                <div className="status-pill">

                    <Database size={16}/>

                    {

                        status.database

                        ?"HEALTHY"

                        :"ERROR"

                    }

                </div>

                <button

                    className="notification-btn"

                >

                    <Bell size={20}/>

                </button>

            </div>

        </header>

    );

}