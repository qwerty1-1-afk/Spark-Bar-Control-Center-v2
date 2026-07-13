import { create } from "zustand";

export const useAIStore = create((set) => ({

    insights: [],

    setInsights: (insights) =>
        set({ insights }),

    addInsight: (insight) =>
        set((state) => ({
            insights: [...state.insights, insight]
        })),

    removeInsight: (id) =>
        set((state) => ({
            insights: state.insights.filter(i => i.id !== id)
        }))

}));