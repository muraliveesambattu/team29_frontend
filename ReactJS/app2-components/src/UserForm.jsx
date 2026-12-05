import { Component } from "react";

class UserForm extends Component {
    constructor() {
        super();
        this.state = {
            user: {
                fname: "",
                lname: ""
            }
        }
    }
    handleInputChange = (event) => {
        // this.setState({ fname: event.target.value })
        const newUser = { ...this.state.user };
        newUser[event.target.name] = event.target.value;
        this.setState({ user: newUser })
    }

    handleSubmit=()=>{
        console.log(this.state.user);
    }
    render() {
        return <div>

            <h2>Welcome to User Form !!!</h2>

            <form>
                <label htmlFor="">First Name</label> :
                <input type="text" name="fname" onChange={(event) => { this.handleInputChange(event) }} value={this.state.fname} /> <br />
                <label htmlFor="">Last Name</label> :
                <input type="text" name="lname" onChange={(event) => { this.handleInputChange(event) }} value={this.state.fname} /> <br />
                <button type="button" onClick={this.handleSubmit}>Add User</button>
            </form>
        </div>
    }
}

export default UserForm