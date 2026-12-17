import React, { Component } from 'react'
import UserComp from './UserComp';

export default class LifeCycleA extends Component {
    // 1st Hook triggered when Component Mounted in the Project 
    constructor(props) {
        super(props)

        this.state = {
            count: 0
        }

        console.log("LifeCycleA constructor Triggered !!!");
    }
    // 2nd hook triggered when Component Mounted 
    static getDerivedStateFromProps() {
        console.log("LifeCycleA getDerivedStateFromProps Triggered !!!");
        return null
    }
    // 3rd hook triggered when Component Mounted 
    render() {
        console.log("LifeCycleA render Triggered !!!");
        return (
            <div>
                <h2>Welcome to LifeCycleA </h2>
                <button onClick={() => { this.setState({ count: this.state.count + 10 }) }}>Increment</button>
                <h2>Count :{this.state.count}</h2>
                {this.state.count !== 10 && <UserComp/>}
                
            </div>
        )
    }
    //4th & last hook triggered when Component Mounted 
    componentDidMount() {
        console.log("LifeCycleA componentDidMount Triggered !!!");
    }

    //2nd hook triggered while updating phase
    shouldComponentUpdate() {
        console.log("LifeCycleA shouldComponentUpdate Triggered !!!");
        return true
    }

    //4th Hook Triggered while updating phase
    getSnapshotBeforeUpdate() {
        console.log("LifeCycleA getSnapShotbeforeUpdate Triggered !!!");
        return null
    }

    // 5th Hook triggered while updating phase
    componentDidUpdate(){
        console.log("LifeCycleA componentDidUpdate Triggered !!!");
    }
}

// LifeCycle Hooks means , a set hidden methods or hidden functions 