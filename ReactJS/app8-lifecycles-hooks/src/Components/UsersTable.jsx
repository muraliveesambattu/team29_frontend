import React, { Component } from 'react'

export default class UsersTable extends Component {

    constructor(props) {
        super(props)

        this.state = {
            users: []
        }
    }

    render() {
        const { users } = this.state

        return (
            <table border={1}>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Username</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Website</th>
                        <th>Edit</th>
                        <th>Delete</th>
                    </tr>
                </thead>

                <tbody>
                    {users.map((user) => (
                        <tr key={user.id}>
                            <td>{user.id}</td>
                            <td>{user.username}</td>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.phone}</td>
                            <td>{user.website}</td>
                            <td>
                                <button onClick={() => this.handleEdit(user)}>Edit</button>
                            </td>
                            <td>
                                <button onClick={() => this.handleDelete(user)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        )
    }

    componentDidMount() {
        this.setState({
            users: this.props.users.slice(0, 10)
        })
    }

    componentDidUpdate(prevProps) {
        if (prevProps.users !== this.props.users) {
            this.setState({
                users: this.props.users.slice(0, 10)
            })
        }
    }
}