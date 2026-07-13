export default function SettingsOverview({ settings }) {

    return (

        <div className="dashboard-panel">

            <h3>

                System Settings

            </h3>

            <table className="inventory-table">

                <thead>

                    <tr>

                        <th>Setting</th>
                        <th>Value</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        settings.map(setting => (

                            <tr key={setting.key}>

                                <td>

                                    {setting.label}

                                </td>

                                <td>

                                    {setting.value}

                                </td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </div>

    );

}