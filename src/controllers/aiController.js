import {

    getInsights,

    createInsight,

    deleteInsight

} from "../services/aiService";

export async function loadInsights(setInsights) {

    const insights = await getInsights();

    setInsights(insights);

}

export async function createNewInsight(addInsight, insight) {

    const created = await createInsight(insight);

    addInsight(created);

}

export async function removeInsight(removeItem, insight) {

    await deleteInsight(insight.id);

    removeItem(insight.id);

}