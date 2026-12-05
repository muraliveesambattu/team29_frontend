import { Component } from "react";
import './userManagement.css';

class UserManagement extends Component {
    constructor() {
        super();
        this.state = {
            users: [
                { fname: "Ram", lname: "Krishna", email: "ram@gmail.com", contact: 9663856625 },
                { fname: "Sai", lname: "Kumar", email: "sai.kumar@gmail.com", contact: 9876543210 },
                { fname: "Priya", lname: "Sharma", email: "priya.sharma@gmail.com", contact: 9876501234 },
                { fname: "Arjun", lname: "Reddy", email: "arjun.reddy@gmail.com", contact: 9123456780 },
                { fname: "Ananya", lname: "Rao", email: "ananya.rao@gmail.com", contact: 9988776655 }
            ],
            user: {
                fname: "",
                lname: "",
                email: "",
                contact: ""
            },
            editIndex: null
        }
    }

    // Deleting a user with complete Object
    // handleDelete=(user)=>{
    //     const newUsers = this.state.users.filter((newUsr)=>{
    //         return newUsr.email !== user.email
    //     })
    //     this.setState({users:newUsers})
    // };


    handleDelete = (index) => {
        // We cant Update or delete state directly 
        // 1. Create a Copy of State 
        // 2. Delete or update the State 
        // 3. Re assign the value back to state 

        const newUsers = [...this.state.users]
        newUsers.splice(index, 1)
        this.setState({ users: newUsers })
    }
    handleChange = (event) => {
        const newUser = { ...this.state.user };
        newUser[event.target.name] = event.target.value
        this.setState({ user: newUser })
    }
    handleSubmit = () => {
        console.log(this.state.user);
        const newUsers = [...this.state.users]
        newUsers.push(this.state.user)
        this.setState({ users: newUsers })
        this.clearUserForm()
    }
    clearUserForm = () => {
        const newUser = {
            fname: "",
            lname: "",
            email: "",
            contact: ""
        }
        this.setState({ user: newUser })
    }
    handleEdit = (user, index) => {
        this.setState({ user: user, editIndex: index })
    }

    handleUpdate = () => {
        const newUsers = [...this.state.users];
        newUsers[this.state.editIndex] = this.state.user;
        this.setState({ users: newUsers, editIndex: null })
        this.clearUserForm()
    }
    render() {
        const { fname, lname, email, contact } = this.state.user
        return <div>
            <h2>Welcome to User Management !!!</h2>
            <form>
                <label htmlFor="">First Name : </label>
                <input type="text" name="fname" value={fname} onChange={(event) => { this.handleChange(event) }} /> <br />
                <label htmlFor="">Last Name : </label>
                <input type="text" name="lname" value={lname} onChange={(event) => { this.handleChange(event) }} /> <br />
                <label htmlFor="">Email  : </label>
                <input type="text" name="email" value={email} onChange={(event) => { this.handleChange(event) }} /> <br />
                <label htmlFor="">Contact : </label>
                <input type="text" name="contact" value={contact} onChange={(event) => { this.handleChange(event) }} /> <br />

                {this.state.editIndex == null ? <button type="button" onClick={this.handleSubmit}>Create User</button> : <button type="button" onClick={this.handleUpdate}>Update User</button>}


            </form>
            <table border={1}>
                <thead>
                    <tr>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Email</th>
                        <th>Contact</th>
                        <th>Edit</th>
                        <th>Delete</th>
                    </tr>
                </thead>
                <tbody>
                    {this.state.users.map((user, index) => {
                        return <tr key={index}>
                            <td>{user.fname}</td>
                            <td>{user.lname}</td>
                            <td>{user.email}</td>
                            <td>{user.contact}</td>
                            <td>
                                <button onClick={() => { this.handleEdit(user, index) }}>Edit</button>
                            </td>
                            <td>
                                {/* <button onClick={()=>{this.handleDelete(user)}}>Delete</button> */}
                                <button onClick={() => { this.handleDelete(index) }}>Delete</button>
                            </td>
                        </tr>
                    })}
                </tbody>
            </table>
        </div>
    }
}

export default UserManagement