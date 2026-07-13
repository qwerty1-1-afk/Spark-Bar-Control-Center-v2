export default function SettingsStats({ settings }) {

    return (

        <div className="cards-grid">

            <div className="status-card">

                <span>Total Settings</span>

                <h2>{settings.length}</h2>

            </div>

            <div className="status-card">

                <span>Enabled</span>

                <h2>

                    {
                        settings.filter(s =>
                            String(s.value).toLowerCase() === "enabled"
                        ).length
                    }

                </h2>

            </div>

            <div className="status-card">

                <span>Configuration</span>

                <h2>OK</h2>

            </div>

        </div>

    );

}