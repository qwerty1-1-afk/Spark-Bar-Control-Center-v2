export default function UserTable({ users }) {

    return (

        <table className="inventory-table">

            <thead>

                <tr>

                    <th>Name</th>
                    <th>Role</th>
                    <th>Email</th>
                    <th>Status</th>

                </tr>

            </thead>

            <tbody>

                {

                    users.map(user => (

                        <tr key={user.id}>

                            <td>{user.name}</td>
                            <td>{user.role}</td>
                            <td>{user.email}</td>
                            <td>{user.status}</td>

                        </tr>

                    ))

                }

            </tbody>

        </table>

    );

}