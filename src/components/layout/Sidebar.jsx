import { NavLink } from "react-router-dom";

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
    Bell,
    LogOut
} from "lucide-react";

const menu = [

    {
        icon: LayoutDashboard,
        title: "Dashboard",
        path: "/"
    },

    {
        icon: Package,
        title: "Inventory",
        path: "/inventory"
    },

    {
        icon: Users,
        title: "Users",
        path: "/users"
    },

    {
        icon: BarChart3,
        title: "Reports",
        path: "/reports"
    },

    {
        icon: Database,
        title: "Backups",
        path: "/backups"
    },

    {
        icon: Globe,
        title: "Cloudflare",
        path: "/cloudflare"
    },

    {
        icon: Bot,
        title: "AI Center",
        path: "/ai"
    },

    {
        icon: Shield,
        title: "Security",
        path: "/security"
    },

    {
        icon: Settings,
        title: "Settings",
        path: "/settings"
    },

    {
        icon: Bell,
        title: "Notifications",
        path: "/notifications"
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

                            <NavLink
                                key={item.title}
                                to={item.path}
                                className={({ isActive }) =>
                                    isActive
                                        ? "nav-button active"
                                        : "nav-button"
                                }
                            >

                                <Icon size={20} />

                                <span>

                                    {item.title}

                                </span>

                            </NavLink>

                        );

                    })

                }

            </nav>

            <button className="logout">

                <LogOut size={20} />

                Exit

            </button>

        </aside>

    );

}