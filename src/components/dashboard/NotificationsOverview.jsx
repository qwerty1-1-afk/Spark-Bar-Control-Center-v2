export default function NotificationsOverview({ notifications }) {

    return (

        <div className="dashboard-panel">

            <h3>

                Recent Notifications

            </h3>

            <div className="activity-list">

                {

                    notifications.map(item => (

                        <div
                            key={item.id}
                            className="activity-row"
                        >

                            <div>

                                <strong>

                                    {item.title}

                                </strong>

                                <p>

                                    {item.message}

                                </p>

                            </div>

                            <span>

                                {item.type}

                            </span>

                        </div>

                    ))

                }

            </div>

        </div>

    );

}