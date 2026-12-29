import React, { Component } from 'react'
import { connect } from 'react-redux'
import { deleteUserAction } from '../reducers/userSlice';

class UserManagement extends Component {
    handleDelete=(user)=>{
        this.props.dispatch(deleteUserAction(user))
    }
    render() {
        console.log(this.props);
        const { users } = this.props
        return (
            <div>
                <h2>Welcome to UserManagement </h2>
                <ul>
                    {users.map((user,i)=> <li key={i} onClick={()=>{this.handleDelete(user)}}>{user}</li> )}
                </ul>
            </div>
        )
    }
}

function mapStateToProps(props) {
    return {
        users: props.users
    }
}

export default connect(mapStateToProps)(UserManagement)