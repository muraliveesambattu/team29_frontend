import React, { Component } from 'react'
import Parent from './Parent'

export default class Main extends Component {
    constructor(props) {
        super(props)

        this.state = {
            message: "Welcome to React Context API Topic"
        }
    }
    render() {
        return (
            <div>
                <h2>Welcome to Main Component</h2>
                <hr />
                <Parent message={this.state.message}/>
            </div>
        )
    }
}
