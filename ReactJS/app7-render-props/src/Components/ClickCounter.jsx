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
    };
    handleDecrement = () => {
        this.setState({ count: this.state.count - 1 })

    };
    handleReset = () => {
        this.setState({ count: 0 })

    };
    render() {
        return (
            <div>
                <h2>HoverCouner</h2>

                <button onClick={this.handleIncrement}>Increment Count</button>
                <button onClick={this.handleDecrement}>Decrement Count</button>
                <button onClick={this.handleReset}>Reset Count</button>

                <h2>Count : {this.state.count}</h2>
            </div>
        )
    }
}
