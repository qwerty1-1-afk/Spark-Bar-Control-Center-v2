import {

    getUsers

} from "../services/usersService";

export async function loadUsers(setUsers){

    const users=await getUsers();

    setUsers(users);

}

export async function createNewUser(){

    return false;

}

export async function editExistingUser(){

    return false;

}

export async function removeExistingUser(){

    return false;

}
