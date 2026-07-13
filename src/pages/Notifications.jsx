import { useEffect } from "react";

import NotificationsStats from "../components/cards/NotificationsStats";
import NotificationsOverview from "../components/dashboard/NotificationsOverview";

import { useNotificationsStore } from "../store/notificationsStore";

import { loadNotifications } from "../controllers/notificationsController";

export default function Notifications() {

    const notifications = useNotificationsStore(
        state => state.notifications
    );

    const setNotifications = useNotificationsStore(
        state => state.setNotifications
    );

    useEffect(() => {

        loadNotifications(setNotifications);

    }, [setNotifications]);

    return (

        <>

            <div className="page-title">

                <h2>

                    Notifications

                </h2>

                <p>

                    Review alerts and operational notifications.

                </p>

            </div>

            <NotificationsStats notifications={notifications} />

            <NotificationsOverview notifications={notifications} />

        </>

    );

}