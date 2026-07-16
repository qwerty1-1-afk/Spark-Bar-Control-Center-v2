export default function NotificationsStats({ notifications }) {

    const total = notifications.length;

    const warnings = notifications.filter(
        (item) => item.type === "Warning"
    ).length;

    const security = notifications.filter(
        (item) => item.type === "Security"
    ).length;

    return (

        <div className="cards-grid">

            <div className="status-card">

                <span>Total Notifications</span>

                <h2>{total}</h2>

            </div>

            <div className="status-card">

                <span>Warnings</span>

                <h2>{warnings}</h2>

            </div>

            <div className="status-card">

                <span>Security</span>

                <h2>{security}</h2>

            </div>

        </div>

    );

}