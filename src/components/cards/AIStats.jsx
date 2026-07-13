export default function AIStats({ insights }) {

    const total = insights.length;

    const high = insights.filter(
        item => item.priority === "High"
    ).length;

    const medium = insights.filter(
        item => item.priority === "Medium"
    ).length;

    return (

        <div className="cards-grid">

            <div className="status-card">

                <span>Total Insights</span>

                <h2>{total}</h2>

            </div>

            <div className="status-card">

                <span>High Priority</span>

                <h2>{high}</h2>

            </div>

            <div className="status-card">

                <span>Medium Priority</span>

                <h2>{medium}</h2>

            </div>

        </div>

    );

}