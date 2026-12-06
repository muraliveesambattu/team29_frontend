import React from 'react';
import { Component } from 'react';

export const HigherOrderComponent = (WrappedComponent) => {
    return class SomeComp extends Component {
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
            return <WrappedComponent {...this.state}
                handleIncrement={this.handleIncrement}
                handleDecrement={this.handleDecrement}
                resetCount={this.resetCount}
            />;
        }

    };
};
