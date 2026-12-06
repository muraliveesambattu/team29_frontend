import React, { Component } from 'react'

export default class HoverCount extends Component {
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
                <button onMouseOver={this.handleIncrement}>Increment</button>
                <button onMouseOver={this.handleDecrement}>Decrement</button>
                <button onMouseOver={this.resetCount}>Reset</button>
                <h2>Count : {this.state.count}</h2>
            </div>
        )
    }
}
