import React, { Component } from 'react'

export default class UserComp extends Component {
  render() {
    return (
      <div>
        <h2>Welcome to User Component !!!</h2>
      </div>
    )
  }
  componentWillUnmount(){
    console.log("I am going to be removed or Unmounted from this Project !!!!");
  }
}
