import React, { Component } from 'react'

export default class ClickCounter extends Component {
    constructor(props) {
        super(props)

        this.state = {
            count: 0
        }
    }

    handleIncrement = () => {
        this.setState({ count: this.state.count + 1 })
    }
    handleDecrement = () => {
        this.setState({ count: this.state.count - 1 })

    }
    resetCount = () => {
        this.setState({ count: 0 })

    }
    render() {
        return (
            <div>
                <button onClick={this.handleIncrement}>Increment</button>
                <button onClick={this.handleDecrement}>Decrement</button>
                <button onClick={this.resetCount}>Reset</button>
                <h2>Count : {this.state.count}</h2>
            </div>
        )
    }
}
