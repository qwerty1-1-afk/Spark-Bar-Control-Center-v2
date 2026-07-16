import { create } from "zustand";

export const useInventoryStore=create(set=>({

    items:[],

    lastUpdated:null,

    loading:false,

    setLoading:loading=>

        set({loading}),

    setItems:items=>

        set({

            items,

            lastUpdated:new Date()

        }),

    refresh:items=>

        set({

            items,

            lastUpdated:new Date()

        })

}));
