import { create } from "zustand";

export const useUsersStore = create((set) => ({

    users: [],

    setUsers: (users) =>
        set({ users }),

    addUser: (user) =>
        set((state) => ({
            users: [...state.users, user]
        })),

    updateUser: (user) =>
        set((state) => ({
            users: state.users.map((u) =>
                u.id === user.id ? user : u
            )
        })),

    removeUser: (id) =>
        set((state) => ({
            users: state.users.filter((u) => u.id !== id)
        }))

}));