export default function SecurityStats({ events }) {

    const total = events.length;

    const blocked = events.filter(
        event => event.status === "Blocked"
    ).length;

    const approved = events.filter(
        event =>
            event.status === "Approved" ||
            event.status === "Success"
    ).length;

    return (

        <div className="cards-grid">

            <div className="status-card">

                <span>Total Events</span>

                <h2>{total}</h2>

            </div>

            <div className="status-card">

                <span>Approved / Success</span>

                <h2>{approved}</h2>

            </div>

            <div className="status-card">

                <span>Blocked</span>

                <h2>{blocked}</h2>

            </div>

        </div>

    );

}