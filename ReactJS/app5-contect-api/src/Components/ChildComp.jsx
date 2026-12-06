import React, { Component } from 'react'
import UserComp from './UserComp'

export default class ChildComp extends Component {
    render() {
        return (
            <div>
                <h2>Welcome to ChildComp Component !!</h2>
                <hr />
                <UserComp/>
            </div>
        )
    }
}
