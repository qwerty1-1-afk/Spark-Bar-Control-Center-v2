let backups = [

    {
        id: 1,
        name: "Daily Backup",
        location: "Local Storage",
        date: "2026-07-13",
        status: "Completed"
    },

    {
        id: 2,
        name: "Cloud Backup",
        location: "Cloudflare R2",
        date: "2026-07-13",
        status: "Completed"
    },

    {
        id: 3,
        name: "Weekly Archive",
        location: "NAS",
        date: "2026-07-12",
        status: "Pending"
    }

];

export async function getBackups() {

    return [...backups];

}

export async function createBackup(backup) {

    const created = {

        id: Date.now(),

        ...backup

    };

    backups.push(created);

    return created;

}

export async function deleteBackup(id) {

    backups = backups.filter((backup) => backup.id !== id);

}