import { useEffect } from "react";

import NotificationsStats from "../components/cards/NotificationsStats";
import NotificationsOverview from "../components/dashboard/NotificationsOverview";

import { useNotificationsStore } from "../store/notificationsStore";
import { loadNotifications } from "../controllers/notificationsController";

export default function Notifications(){

    const notifications=useNotificationsStore(

        state=>state.notifications

    );

    const setNotifications=useNotificationsStore(

        state=>state.setNotifications

    );

    useEffect(()=>{

        loadNotifications(

            setNotifications

        );

    },[setNotifications]);

    return(

        <>

            <div className="page-title">

                <h2>

                    Notifications Monitor

                </h2>

                <p>

                    Live operational notifications from Spark Bar System

                </p>

            </div>

            <NotificationsStats notifications={notifications}/>

            <NotificationsOverview notifications={notifications}/>

        </>

    );

}
