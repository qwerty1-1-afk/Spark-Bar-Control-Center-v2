export default function BackupsStats({ backups }) {

    const total = backups.length;

    const completed = backups.filter(
        backup => backup.status === "Completed"
    ).length;

    const pending = backups.filter(
        backup => backup.status === "Pending"
    ).length;

    return (

        <div className="cards-grid">

            <div className="status-card">
                <span>Total Backups</span>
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