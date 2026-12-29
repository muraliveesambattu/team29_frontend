import React, { Component } from 'react'
import UserForm from './UserForm'
import UsersTable from './UsersTable'

export default class UsersManagement extends Component {
    constructor(props) {
        super(props)

        this.state = {
            users: [],
            user: {
                id: "",
                name: "",
                email: "",
                username: "",
                phone: "",
                website: ""
            },
            isEdit: false
        }
    }
    getUsersFromServer = () => {
        fetch("http://localhost:3000/users").then(function (response) {
            return response.json()
        }).then(data => {
            console.log(data);
            this.setState({ users: data, isEdit: false })
        })
    }
    handleDelete = (user) => {
        fetch("http://localhost:3000/users/" + user.id, {
            method: "DELETE"
        }).then(() => {
            this.getUsersFromServer()
        })
    }
    handleChange = (event) => {
        const newUser = { ...this.state.user };
        newUser[event.target.name] = event.target.value;
        this.setState({ user: newUser })
    }
    handleSubmit = () => {
        fetch("http://localhost:3000/users", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(this.state.user)
        }).then(() => {
            this.getUsersFromServer();
            this.handleClearForm();
        })
    }
    handleClearForm = () => {
        this.setState({
            user: {
                id: "",
                name: "",
                email: "",
                username: "",
                phone: "",
                website: ""
            }
        })
    }
    handleEdit = (usr) => {
        this.setState({ user: usr, isEdit: true })
    }
    handleUpdate = () => {
        fetch("http://localhost:3000/users/" + this.state.user.id, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(this.state.user)
        }).then(() => {
            this.getUsersFromServer();
            this.handleClearForm();
        })
    }
    render() {
        return (
            <div>
                <h2>Welcome to UsersManagement Page !!!</h2>
                <UserForm
                    user={this.state.user}
                    handleChange={this.handleChange}
                    handleSubmit={this.handleSubmit}
                    isEdit={this.state.isEdit}
                    handleUpdate={this.handleUpdate} />
                    
                <UsersTable users={this.state.users}/>
            </div>
        )
    }

    componentDidMount() {
        this.getUsersFromServer()
    }
}
