import React, { Component } from 'react'
import ParentComp from './ParentComp'
import { ContextProvider } from './UserContext'

export default class MainComp extends Component {
    constructor(props) {
        super(props)

        this.state = {
            message: "Welcome ReactJS Contect API Topic !!!"
        }
    }
    render() {
        return (
            <div>
                <h2>Welcome to MainComp Component </h2>
                <hr />
                <ContextProvider value={this.state.message}>
                      <ParentComp />
                </ContextProvider>
              
            </div>
        )
    }
}
