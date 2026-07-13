export default function ReportsStats({ reports }) {

    const total = reports.length;

    const completed = reports.filter(
        report => report.status === "Completed"
    ).length;

    const pending = reports.filter(
        report => report.status === "Pending"
    ).length;

    return (

        <div className="cards-grid">

            <div className="status-card">
                <span>Total Reports</span>
                <h2>{total}</h2>
            </div>

            <div className="status-card">
                <span>Completed</span>
                <h2>{completed}</h2>
            </div>

            <div className="status-card">
                <span>Pending</span>
                <h2>{pending}</h2>
            </div>

        </div>

    );

}