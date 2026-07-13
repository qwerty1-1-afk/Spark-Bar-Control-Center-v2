import { create } from "zustand";

export const useNotificationsStore = create((set) => ({

    notifications: [],

    setNotifications: (notifications) =>
        set({ notifications }),

    addNotification: (notification) =>
        set((state) => ({
            notifications: [...state.notifications, notification]
        })),

    removeNotification: (id) =>
        set((state) => ({
            notifications: state.notifications.filter(n => n.id !== id)
        }))

}));