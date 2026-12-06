import React, { Component } from 'react'

export default class User extends Component {
  render() {
    console.log("Message in User Component is -> ", this.props.message);
    return (
      <div>
        <h2>Welcome to User Component </h2>
        
        <h1 style={{color:'red'}}>{this.props.message}</h1>
      </div>
    )
  }
}
