import {

    getUsers,

    createUser,

    updateUser,

    deleteUser

} from "../services/usersService";

export async function loadUsers(setUsers) {

    const users = await getUsers();

    setUsers(users);

}

export async function createNewUser(addUser, user) {

    const created = await createUser(user);

    addUser(created);

}

export async function editExistingUser(updateStoreUser, user, updates) {

    await updateUser(user.id, updates);

    updateStoreUser({

        ...user,

        ...updates

    });

}

export async function removeExistingUser(removeUser, user) {

    await deleteUser(user.id);

    removeUser(user.id);

}