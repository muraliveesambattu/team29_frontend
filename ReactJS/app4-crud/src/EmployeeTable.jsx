import { Component } from "react";

class EmployeeTable extends Component {
    constructor() {
        super();
    }

    render() {
        return <div>
            <table border={1}>
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Name</th>
                        <th>Age</th>
                        <th>Designation</th>
                        <th>Department</th>
                        <th>Salary</th>
                        <th>City</th>
                        <th>Email</th>
                        <th>Delete</th>
                    </tr>
                </thead>
                <tbody>
                    {this.props.employeeDetails.map((employee) => {
                        return <tr>
                            <td>{employee.id}</td>
                            <td>{employee.name}</td>
                            <td>{employee.age}</td>
                            <td>{employee.designation}</td>
                            <td>{employee.department}</td>
                            <td>{employee.salary}</td>
                            <td>{employee.city}</td>
                            <td>{employee.email}</td>
                            <td><button onClick={()=>{this.props.handleDeleteFunc(employee)}}>Delete</button></td>
                        </tr>
                    })}
                </tbody>

            </table>
        </div>
    }
}

export default EmployeeTable