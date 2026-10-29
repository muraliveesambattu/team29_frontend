import { Component } from "react";

class StudentList extends Component {

    render() {
        console.log(this.props);
        return <div>
            <h2>I am from Student List Component </h2>
            <ul>
                {this.props.users.map(function (user) {
                    return <li>{user}</li>
                })}
            </ul>
        </div>
    }
}

export default StudentList