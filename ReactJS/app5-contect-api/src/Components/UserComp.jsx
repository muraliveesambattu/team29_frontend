import React, { Component } from 'react'
import { ContextConsumer } from './UserContext'

export default class UserComp extends Component {
    render() {
        return (
            <div>
                <h2>Welcome to UserComp Component !!!</h2>
                <ContextConsumer>
                    {(value) => {
                        return <h1 style={{ color: "red" }}>{value}</h1>
                    }}
                </ContextConsumer>
            </div>
        )
    }
}
