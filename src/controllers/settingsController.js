import {

    getSettings

} from "../services/settingsService";

export async function loadSettings(setSettings){

    const settings=await getSettings();

    setSettings(settings);

}

export async function updateSetting(){

    return false;

}
