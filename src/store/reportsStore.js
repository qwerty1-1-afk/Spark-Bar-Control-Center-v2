import { create } from "zustand";

export const useReportsStore = create((set) => ({

    reports: [],

    setReports: (reports) =>
        set({ reports }),

    addReport: (report) =>
        set((state) => ({
            reports: [...state.reports, report]
        })),

    updateReport: (report) =>
        set((state) => ({
            reports: state.reports.map((r) =>
                r.id === report.id ? report : r
            )
        })),

    removeReport: (id) =>
        set((state) => ({
            reports: state.reports.filter((r) => r.id !== id)
        }))

}));