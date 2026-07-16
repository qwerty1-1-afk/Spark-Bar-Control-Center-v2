import { create } from "zustand";

export const useNotificationsStore=create(set=>({

    notifications:[],

    loading:false,

    lastUpdated:null,

    setNotifications:notifications=>

        set({

            notifications,

            lastUpdated:new Date()

        }),

    refresh:notifications=>

        set({

            notifications,

            lastUpdated:new Date()

        }),

    setLoading:loading=>

        set({

            loading

        })

}));
