import React, { Component } from 'react';
import { HigherOrderComponent } from './HigherOrderComponent';

class ClickCounterHOC extends Component {
    render() {
        return (
            <div>
                <h2>Click Counter Component </h2>
                <button onClick={this.props.handleIncrement}>Increment Count</button>
                <button onClick={this.props.handleDecrement}>Decrement Count</button>
                <button onClick={this.props.resetCount}>Reset Count</button>
                <h2>Count : {this.props.count}</h2>
            </div>
        );
    }
}

export default HigherOrderComponent(ClickCounterHOC);