import { Component } from "react";
import StudentList from "./StudentList";

class StudentDetails extends Component {

    // const users = ["Rashu","Sam","Rahim","Kiran","Kumar"]
    constructor() {
        super();
        this.state = {
            users: ["Rashu", "Sam", "Rahim", "Kiran", "Kumar"],
            areYouEmployed: false,
            netWorth: null,
            some: undefined
        }
    }
    render() {
        return <div>
            <h2>Welcome to Student Details Component</h2>
            {/* <ul>
                {this.state.users.map(function (val){
                    return <li>{val}</li>
                })}
            </ul> */}

            {/* <StudentList allStudents={this.state.users}/> */}
            <StudentList {...this.state} />

        </div>
    }
}

export default StudentDetails