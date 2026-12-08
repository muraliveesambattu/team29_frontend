import React, { Component } from 'react'
import Counter from './Counter'

export default class HoverCounterRP extends Component {
  render() {
    return (
      <div>
        <h2>Welcome to Hover Couner RP Component</h2>
        <Counter
          render={({ count, increment, decrement, reset }) => (
            <div>
              <h2>Click Counter</h2>

              <h3>Count: {count}</h3>

              <button onClick={increment}>
                Increment
              </button>

              <button onClick={decrement}>
                Decrement
              </button>

              <button onClick={reset}>
                Reset
              </button>
            </div>
          )}
        />      </div>
    )
  }
}
