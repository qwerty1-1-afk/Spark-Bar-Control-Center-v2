export default function AIOverview({ insights }) {

    return (

        <div className="dashboard-panel">

            <h3>AI Insights</h3>

            <div className="activity-list">

                {

                    insights.map(item => (

                        <div
                            key={item.id}
                            className="activity-row"
                        >

                            <div>

                                <strong>

                                    {item.title}

                                </strong>

                                <p>

                                    {item.description}

                                </p>

                            </div>

                            <span>

                                {item.priority}

                            </span>

                        </div>

                    ))

                }

            </div>

        </div>

    );

}