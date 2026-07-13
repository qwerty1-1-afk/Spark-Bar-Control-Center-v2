let insights = [

    {
        id: 1,
        title: "Sales Forecast",
        description: "Weekend sales expected to increase by 18%.",
        priority: "High"
    },

    {
        id: 2,
        title: "Inventory Alert",
        description: "Ice Cubes stock is critically low.",
        priority: "Medium"
    },

    {
        id: 3,
        title: "Staff Recommendation",
        description: "Add one bartender during peak hours.",
        priority: "Low"
    }

];

export async function getInsights() {

    return [...insights];

}

export async function createInsight(insight) {

    const created = {

        id: Date.now(),

        ...insight

    };

    insights.push(created);

    return created;

}

export async function deleteInsight(id) {

    insights = insights.filter(item => item.id !== id);

}