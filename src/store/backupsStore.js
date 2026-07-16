import { create } from "zustand";

export const useBackupsStore = create((set) => ({

    backups: [],

    setBackups: (backups) =>
        set({
            backups
        }),

    addBackup: (backup) =>
        set((state) => ({
            backups: [...state.backups, backup]
        })),

    removeBackup: (id) =>
        set((state) => ({
            backups: state.backups.filter((backup) => backup.id !== id)
        }))

}));