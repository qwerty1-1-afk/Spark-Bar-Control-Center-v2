import { create } from "zustand";

export const useReportsStore=create(set=>({

    reports:[],

    loading:false,

    lastUpdated:null,

    setReports:reports=>

        set({

            reports,

            lastUpdated:new Date()

        }),

    refresh:reports=>

        set({

            reports,

            lastUpdated:new Date()

        }),

    setLoading:loading=>

        set({

            loading

        })

}));
