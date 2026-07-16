const API = "http://127.0.0.1:3000";

export async function getUsers() {

    const response = await fetch(

        `${API}/api/system-users`

    );

    if (!response.ok)

        throw new Error("Unable to load users.");

    return await response.json();

}

export async function createUser(user) {

    const response = await fetch(

        `${API}/api/system-users`,

        {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(user)

        }

    );

    return await response.json();

}

export async function updateUser(id, updates) {

    await fetch(

        `${API}/api/system-users/${id}`,

        {

            method: "PUT",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(updates)

        }

    );

}

export async function deleteUser(id) {

    await fetch(

        `${API}/api/system-users/${id}`,

        {

            method: "DELETE"

        }

    );

}