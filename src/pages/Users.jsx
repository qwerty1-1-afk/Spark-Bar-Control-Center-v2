import { useEffect } from "react";

import UserStats from "../components/cards/UserStats";
import UserTable from "../components/tables/UserTable";

import { useUsersStore } from "../store/usersStore";
import { loadUsers } from "../controllers/usersController";

export default function Users() {

    const users = useUsersStore(state => state.users);
    const setUsers = useUsersStore(state => state.setUsers);

    useEffect(() => {

        loadUsers(setUsers);

    }, [setUsers]);

    return (

        <>

            <div className="page-title">

                <h2>

                    Users & Roles

                </h2>

                <p>

                    Manage staff accounts and access roles.

                </p>

            </div>

            <UserStats users={users} />

            <div className="dashboard-panel">

                <UserTable users={users} />

            </div>

        </>

    );

}