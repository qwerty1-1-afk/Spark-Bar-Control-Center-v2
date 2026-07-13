import { create } from "zustand";

export const useInventoryStore = create((set) => ({

    items: [],

    setItems: (items) =>
        set({ items }),

    addItem: (item) =>
        set(state => ({
            items: [...state.items, item]
        })),

    updateItem: (item) =>
        set(state => ({
            items: state.items.map(i =>
                i.id === item.id ? item : i
            )
        })),

    removeItem: (id) =>
        set(state => ({
            items: state.items.filter(i => i.id !== id)
        }))

}));
