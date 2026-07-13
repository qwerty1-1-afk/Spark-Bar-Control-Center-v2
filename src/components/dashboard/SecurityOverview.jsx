export default function SecurityOverview({ events }) {

    return (

        <div className="dashboard-panel">

            <h3>

                Recent Security Events

            </h3>

            <div className="activity-list">

                {

                    events.map(event => (

                        <div
                            key={event.id}
                            className="activity-row"
                        >

                            <div>

                                <strong>

                                    {event.type}

                                </strong>

                                <p>

                                    {event.user}

                                </p>

                            </div>

                            <div>

                                <span>

                                    {event.time}

                                </span>

                                <strong>

                                    {event.status}

                                </strong>

                            </div>

                        </div>

                    ))

                }

            </div>

        </div>

    );

}