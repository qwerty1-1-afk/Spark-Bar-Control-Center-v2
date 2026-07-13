import { useEffect } from "react";

import AIStats from "../components/cards/AIStats";
import AIOverview from "../components/dashboard/AIOverview";

import { useAIStore } from "../store/aiStore";

import { loadInsights } from "../controllers/aiController";

export default function AICenter() {

    const insights = useAIStore(state => state.insights);

    const setInsights = useAIStore(state => state.setInsights);

    useEffect(() => {

        loadInsights(setInsights);

    }, [setInsights]);

    return (

        <>

            <div className="page-title">

                <h2>

                    AI Center

                </h2>

                <p>

                    AI recommendations and operational insights.

                </p>

            </div>

            <AIStats insights={insights} />

            <AIOverview insights={insights} />

        </>

    );

}