import {
    Server,
    Wifi,
    Database,
    Shield
} from "lucide-react";

const actions=[

    {

        title:"Start Server",

        icon:Server,

        color:"#10b981",

        action:()=>window.spark.startServer()

    },

    {

        title:"Restart Tunnel",

        icon:Wifi,

        color:"#3b82f6",

        action:()=>window.spark.restartTunnel()

    },

    {

        title:"Backup Database",

        icon:Database,

        color:"#f59e0b",

        action:()=>window.spark.backupDatabase()

    },

    {

        title:"Security Scan",

        icon:Shield,

        color:"#ef4444",

        action:()=>alert("Coming Soon")

    }

];

export default function QuickActions(){

    return(

        <div className="dashboard-panel">

            <h3>

                Quick Actions

            </h3>

            <div className="quick-grid">

                {

                    actions.map(item=>{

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

    );

}
