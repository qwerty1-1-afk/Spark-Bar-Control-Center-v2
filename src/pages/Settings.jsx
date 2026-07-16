import { useEffect } from "react";

import SettingsStats from "../components/cards/SettingsStats";
import SettingsOverview from "../components/dashboard/SettingsOverview";

import { useSettingsStore } from "../store/settingsStore";
import { loadSettings } from "../controllers/settingsController";

export default function Settings(){

    const settings=useSettingsStore(

        state=>state.settings

    );

    const setSettings=useSettingsStore(

        state=>state.setSettings

    );

    useEffect(()=>{

        loadSettings(

            setSettings

        );

    },[setSettings]);

    return(

        <>

            <div className="page-title">

                <h2>

                    System Settings

                </h2>

                <p>

                    Live configuration from Spark Bar System

                </p>

            </div>

            <SettingsStats settings={settings}/>

            <SettingsOverview settings={settings}/>

        </>

    );

}
