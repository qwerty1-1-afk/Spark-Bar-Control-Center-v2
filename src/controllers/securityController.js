import {

    getSecurityEvents,

    createSecurityEvent,

    deleteSecurityEvent

} from "../services/securityService";

export async function loadSecurityEvents(setEvents) {

    const events = await getSecurityEvents();

    setEvents(events);

}

export async function createNewSecurityEvent(addEvent, event) {

    const created = await createSecurityEvent(event);

    addEvent(created);

}

export async function removeSecurityEvent(removeEvent, event) {

    await deleteSecurityEvent(event.id);

    removeEvent(event.id);

}