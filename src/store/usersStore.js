import { create } from "zustand";

export const useUsersStore=create(set=>({

    users:[],

    loading:false,

    lastUpdated:null,

    setUsers:users=>

        set({

            users,

            lastUpdated:new Date()

        }),

    refresh:users=>

        set({

            users,

            lastUpdated:new Date()

        }),

    setLoading:loading=>

        set({

            loading

        })

}));
