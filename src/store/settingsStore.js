import { create } from "zustand";

export const useSettingsStore=create(set=>({

    settings:[],

    loading:false,

    lastUpdated:null,

    setSettings:settings=>

        set({

            settings,

            lastUpdated:new Date()

        }),

    refresh:settings=>

        set({

            settings,

            lastUpdated:new Date()

        }),

    setLoading:loading=>

        set({

            loading

        })

}));
