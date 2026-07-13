import {
    Bell,
    Search,
    Wifi,
    Server,
    Database
} from "lucide-react";

export default function Topbar() {

    return (

        <header className="topbar">

            <div className="top-left">

                <h1>

                    Spark Bar Control Center

                </h1>

            </div>

            <div className="search-box">

                <Search size={18}/>

                <input
                    type="text"
                    placeholder="Search anything..."
                />

            </div>

            <div className="status-icons">

                <div className="status-pill">

                    <Server size={16}/>

                    Server

                </div>

                <div className="status-pill">

                    <Wifi size={16}/>

                    Tunnel

                </div>

                <div className="status-pill">

                    <Database size={16}/>

                    Database

                </div>

                <button className="notification-btn">

                    <Bell size={20}/>

                </button>

            </div>

        </header>

    );

}