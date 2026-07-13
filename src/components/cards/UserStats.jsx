export default function UserStats({ users }) {

    const total = users.length;

    const active = users.filter(
        user => user.status === "Active"
    ).length;

    const inactive = users.filter(
        user => user.status === "Inactive"
    ).length;

    return (

        <div className="cards-grid">

            <div className="status-card">
                <span>Total Users</span>
                <h2>{total}</h2>
            </div>

            <div className="status-card">
                <span>Active</span>
                <h2>{active}</h2>
            </div>

            <div className="status-card">
                <span>Inactive</span>
                <h2>{inactive}</h2>
            </div>

        </div>

    );

}