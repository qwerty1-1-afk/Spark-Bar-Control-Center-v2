let events = [

    {
        id: 1,
        type: "Login",
        user: "Admin",
        time: "09:15",
        status: "Success"
    },

    {
        id: 2,
        type: "Failed Login",
        user: "Unknown",
        time: "09:42",
        status: "Blocked"
    },

    {
        id: 3,
        type: "Backup Access",
        user: "Manager",
        time: "10:08",
        status: "Approved"
    }

];

export async function getSecurityEvents() {

    return [...events];

}

export async function createSecurityEvent(event) {

    const created = {

        id: Date.now(),

        ...event

    };

    events.push(created);

    return created;

}

export async function deleteSecurityEvent(id) {

    events = events.filter(event => event.id !== id);

}