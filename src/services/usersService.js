let users = [

    {
        id: 1,
        name: "Admin",
        role: "Administrator",
        email: "admin@sparkbar.local",
        status: "Active"
    },

    {
        id: 2,
        name: "John Smith",
        role: "Manager",
        email: "john@sparkbar.local",
        status: "Active"
    },

    {
        id: 3,
        name: "Sarah Lee",
        role: "Cashier",
        email: "sarah@sparkbar.local",
        status: "Inactive"
    }

];

export async function getUsers() {

    return [...users];

}

export async function createUser(user) {

    const created = {

        id: Date.now(),

        ...user

    };

    users.push(created);

    return created;

}

export async function updateUser(id, updates) {

    users = users.map((user) =>
        user.id === id
            ? { ...user, ...updates }
            : user
    );

}

export async function deleteUser(id) {

    users = users.filter((user) => user.id !== id);

}