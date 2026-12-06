import React, { Component } from 'react'
import ChildComp from './ChildComp'

export default class ParentComp extends Component {
  render() {
    return (
      <div>
        <h2>Welcome to ParentComp Component !!</h2>
        <hr />
        <ChildComp/>
      </div>
    )
  }
}
