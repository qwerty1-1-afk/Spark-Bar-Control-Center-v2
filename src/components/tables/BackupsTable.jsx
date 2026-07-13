export default function BackupsTable({ backups }) {

    return (

        <table className="inventory-table">

            <thead>

                <tr>

                    <th>Name</th>
                    <th>Location</th>
                    <th>Date</th>
                    <th>Status</th>

                </tr>

            </thead>

            <tbody>

                {

                    backups.map(backup => (

                        <tr key={backup.id}>

                            <td>{backup.name}</td>
                            <td>{backup.location}</td>
                            <td>{backup.date}</td>
                            <td>{backup.status}</td>

                        </tr>

                    ))

                }

            </tbody>

        </table>

    );

}