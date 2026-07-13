import {

    getSettings,

    saveSetting

} from "../services/settingsService";

export async function loadSettings(setSettings) {

    const settings = await getSettings();

    setSettings(settings);

}

export async function updateSetting(updateStoreSetting, key, value) {

    await saveSetting(key, value);

    updateStoreSetting(key, value);

}