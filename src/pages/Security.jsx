import { useEffect } from "react";

import SecurityStats from "../components/cards/SecurityStats";
import SecurityOverview from "../components/dashboard/SecurityOverview";

import { useSecurityStore } from "../store/securityStore";

import { loadSecurityEvents } from "../controllers/securityController";

export default function Security() {

    const events = useSecurityStore(state => state.events);

    const setEvents = useSecurityStore(state => state.setEvents);

    useEffect(() => {

        loadSecurityEvents(setEvents);

    }, [setEvents]);

    return (

        <>

            <div className="page-title">

                <h2>

                    Security

                </h2>

                <p>

                    Review system activity and security events.

                </p>

            </div>

            <SecurityStats events={events} />

            <SecurityOverview events={events} />

        </>

    );

}