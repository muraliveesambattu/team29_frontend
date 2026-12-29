import React, { Component } from 'react'
import { connect } from 'react-redux'

class StudentManagement extends Component {
    render() {
        const { students } = this.props
        return (
            <div>
                <h2>Welcome to StudentManagement Component </h2>
                <ul>
                    {students.map((std, i) => <li key={i}>{std}</li>)}
                </ul>
            </div>
        )
    }
}
function mapStateToProps(props) {
    return {
        students: props.students
    }
}

export default connect(mapStateToProps)(StudentManagement)