import { useEffect } from "react";

import UserStats from "../components/cards/UserStats";
import UserTable from "../components/tables/UserTable";

import { loadUsers } from "../controllers/usersController";
import { useUsersStore } from "../store/usersStore";

export default function Users(){

    const users=useUsersStore(

        state=>state.users

    );

    const setUsers=useUsersStore(

        state=>state.setUsers

    );

    useEffect(()=>{

        loadUsers(

            setUsers

        );

    },[setUsers]);

    return(

        <>

            <div className="page-title">

                <h2>

                    Users Monitor

                </h2>

                <p>

                    Live users from Spark Bar System

                </p>

            </div>

            <UserStats users={users}/>

            <div className="dashboard-panel">

                <UserTable users={users}/>

            </div>

        </>

    );

}
