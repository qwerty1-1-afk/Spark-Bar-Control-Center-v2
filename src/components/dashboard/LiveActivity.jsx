import {
    Activity,
    CheckCircle2,
    AlertTriangle,
    XCircle,
    LoaderCircle
} from "lucide-react";

export default function LiveActivity({ items = [] }) {

    function icon(type) {

        switch (type) {

            case "success":
                return <CheckCircle2 size={18} />;

            case "warning":
                return <AlertTriangle size={18} />;

            case "error":
                return <XCircle size={18} />;

            case "loading":
                return <LoaderCircle size={18} className="spin" />;

            default:
                return <Activity size={18} />;

        }

    }

    return (

        <div className="dashboard-panel large-panel">

            <h3>Live Activity</h3>

            <div className="activity-list">

                {

                    items.length === 0 ? (

                        <div className="activity-row">

                            <Activity size={18} />

                            <span>No recent activity.</span>

                        </div>

                    ) : (

                        items.map((item, index) => (

                            <div
                                key={index}
                                className="activity-row"
                            >

                                {icon(item.type)}

                                <span>

                                    {item.message}

                                </span>

                                <small>

                                    {item.time}

                                </small>

                            </div>

                        ))

                    )

                }

            </div>

        </div>

    );

}