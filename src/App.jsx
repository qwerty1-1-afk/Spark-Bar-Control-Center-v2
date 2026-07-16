import { Routes, Route, Navigate } from "react-router-dom";

import MainLayout from "./components/layout/MainLayout";

import Dashboard from "./pages/Dashboard";
import Inventory from "./pages/Inventory";
import Users from "./pages/Users";
import Reports from "./pages/Reports";
import Backups from "./pages/Backups";
import Cloudflare from "./pages/Cloudflare";
import AICenter from "./pages/AICenter";
import Security from "./pages/Security";
import Settings from "./pages/Settings";
import Notifications from "./pages/Notifications";

export default function App() {

    return (

        <Routes>

            <Route element={<MainLayout />}>

                <Route path="/" element={<Dashboard />} />
                <Route path="/inventory" element={<Inventory />} />
                <Route path="/users" element={<Users />} />
                <Route path="/reports" element={<Reports />} />
                <Route path="/backups" element={<Backups />} />
                <Route path="/cloudflare" element={<Cloudflare />} />
                <Route path="/ai" element={<AICenter />} />
                <Route path="/security" element={<Security />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/notifications" element={<Notifications />} />

            </Route>

            <Route
                path="*"
                element={<Navigate to="/" replace />}
            />

        </Routes>

    );

}