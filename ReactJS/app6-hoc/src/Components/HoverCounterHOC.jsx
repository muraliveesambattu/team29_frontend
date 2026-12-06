import React, { Component } from 'react'
import { HigherOrderComponent } from './HigherOrderComponent'

class HoverCounterHOC extends Component {
    render() {
        return (
            <div>
                <h2>HoverCounterHOC</h2>
                <button onMouseOver={this.props.handleIncrement}>Increment Count</button>
                <button onMouseOver={this.props.handleDecrement}>Decrement Count</button>
                <button onMouseOver={this.props.resetCount}>Reset Count</button>
                <h2>Count : {this.props.count}</h2>
            </div>
        )
    }
}

export default HigherOrderComponent(HoverCounterHOC)