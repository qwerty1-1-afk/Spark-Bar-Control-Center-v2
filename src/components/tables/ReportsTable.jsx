export default function ReportsTable({ reports }) {

    return (

        <table className="inventory-table">

            <thead>

                <tr>

                    <th>Title</th>
                    <th>Type</th>
                    <th>Date</th>
                    <th>Status</th>

                </tr>

            </thead>

            <tbody>

                {

                    reports.map(report => (

                        <tr key={report.id}>

                            <td>{report.title}</td>
                            <td>{report.type}</td>
                            <td>{report.date}</td>
                            <td>{report.status}</td>

                        </tr>

                    ))

                }

            </tbody>

        </table>

    );

}