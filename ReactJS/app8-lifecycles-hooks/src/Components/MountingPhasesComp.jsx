import React, { Component } from 'react'

export default class MountingPhasesComp extends Component {
    constructor(props) {
        super(props)

        this.state = {
            salary: 10000
        }
    }
    static getDerivedStateFromProps(props, state) {
        console.log(props);
        console.log(state);
        if (props.experience > 5) {
            return {
                salary: 20000
            }
        }
    }
    render() {
        return (
            <div>
                <h2>Welcome to MountingPhasesComp - Demo</h2>
                <h2>Salary : {this.state.salary}</h2>
            </div>
        )
    }
}
