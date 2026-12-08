import React, { Component } from 'react'
import Counter from './Counter'

export default class ClickCounterRP extends Component {
    render() {
        return (
            <>
                <h2>Welcome to Click Counter RP Component !!</h2>
                <Counter
                    render={({ count, increment, decrement, reset }) => (
                        <div>
                            <h2>Hover Counter</h2>

                            <h3>Count: {count}</h3>

                            <button onMouseEnter={increment}>
                                Increment
                            </button>

                            <button onMouseEnter={decrement}>
                                Decrement
                            </button>

                            <button onMouseEnter={reset}>
                                Reset
                            </button>
                        </div>
                    )}
                />
            </>
        )
    }
}
