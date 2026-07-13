import {

    getBackups,

    createBackup,

    deleteBackup

} from "../services/backupsService";

export async function loadBackups(setBackups) {

    const backups = await getBackups();

    setBackups(backups);

}

export async function createNewBackup(addBackup, backup) {

    const created = await createBackup(backup);

    addBackup(created);

}

export async function removeExistingBackup(removeBackup, backup) {

    await deleteBackup(backup.id);

    removeBackup(backup.id);

}