export async function getUsers(){

    const response=await window.spark.getUsers();

    return response.users ??

           response.data ??

           [];

}

export async function createUser(){

    return false;

}

export async function updateUser(){

    return false;

}

export async function deleteUser(){

    return false;

}
