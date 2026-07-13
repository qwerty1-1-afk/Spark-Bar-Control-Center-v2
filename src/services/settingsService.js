let settings = [

    {
        key: "theme",
        label: "Theme",
        value: "Dark"
    },

    {
        key: "autoBackup",
        label: "Automatic Backup",
        value: "Enabled"
    },

    {
        key: "notifications",
        label: "Notifications",
        value: "Enabled"
    },

    {
        key: "currency",
        label: "Currency",
        value: "USD"
    }

];

export async function getSettings() {

    return [...settings];

}

export async function saveSetting(key, value) {

    settings = settings.map(setting =>
        setting.key === key
            ? { ...setting, value }
            : setting
    );

}