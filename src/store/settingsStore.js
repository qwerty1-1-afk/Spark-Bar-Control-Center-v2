import { create } from "zustand";

export const useSettingsStore = create((set) => ({

    settings: [],

    setSettings: (settings) =>
        set({ settings }),

    updateSetting: (key, value) =>
        set((state) => ({
            settings: state.settings.map(setting =>
                setting.key === key
                    ? { ...setting, value }
                    : setting
            )
        }))

}));