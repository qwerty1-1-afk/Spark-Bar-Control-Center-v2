import {
    LayoutDashboard,
    Users,
    Package,
    BarChart3,
    Database,
    Globe,
    Shield,
    Bot,
    Settings,
    LogOut
} from "lucide-react";

const menu = [

    {
        icon: LayoutDashboard,
        title: "Dashboard"
    },

    {
        icon: Package,
        title: "Inventory"
    },

    {
        icon: Users,
        title: "Users"
    },

    {
        icon: BarChart3,
        title: "Reports"
    },

    {
        icon: Database,
        title: "Backups"
    },

    {
        icon: Globe,
        title: "Cloudflare"
    },

    {
        icon: Bot,
        title: "AI Center"
    },

    {
        icon: Shield,
        title: "Security"
    },

    {
        icon: Settings,
        title: "Settings"
    }

];

export default function Sidebar() {

    return (

        <aside className="sidebar">

            <div className="sidebar-header">

                <img
                    src="/hero.png"
                    alt="Spark Bar"
                    className="logo"
                />

                <div>

                    <h2>Spark Bar</h2>

                    <p>Control Center</p>

                </div>

            </div>

            <nav>

                {

                    menu.map(item => {

                        const Icon = item.icon;

                        return (

                            <button
                                key={item.title}
                                className="nav-button"
                            >

                                <Icon
                                    size={20}
                                />

                                <span>

                                    {item.title}

                                </span>

                            </button>

                        );

                    })

                }

            </nav>

            <button className="logout">

                <LogOut size={20}/>

                Exit

            </button>

        </aside>

    );

}