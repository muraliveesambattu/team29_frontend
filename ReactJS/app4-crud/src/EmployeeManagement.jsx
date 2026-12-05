import { Component } from "react";
import EmployeeTable from "./EmployeeTable";
import EmployeeForm from "./EmployeeForm";

class EmployeeManagement extends Component {
    constructor() {
        super();
        this.state = {
            employees: [
                {
                    id: 101,
                    name: "Rahul",
                    age: 25,
                    designation: "Frontend Developer",
                    department: "IT",
                    salary: 45000,
                    city: "Bangalore",
                    email: "rahul@company.com"
                },
                {
                    id: 102,
                    name: "Priya",
                    age: 28,
                    designation: "Backend Developer",
                    department: "IT",
                    salary: 55000,
                    city: "Chennai",
                    email: "priya@company.com"
                },
                {
                    id: 103,
                    name: "Kiran",
                    age: 30,
                    designation: "Full Stack Developer",
                    department: "Development",
                    salary: 65000,
                    city: "Hyderabad",
                    email: "kiran@company.com"
                },
                {
                    id: 104,
                    name: "Sneha",
                    age: 26,
                    designation: "UI/UX Designer",
                    department: "Design",
                    salary: 40000,
                    city: "Pune",
                    email: "sneha@company.com"
                },
                {
                    id: 105,
                    name: "Arjun",
                    age: 32,
                    designation: "Project Manager",
                    department: "Management",
                    salary: 80000,
                    city: "Bangalore",
                    email: "arjun@company.com"
                }
            ],
            employee: {
                id: null,
                name: "",
                age: null,
                designation: "",
                department: "",
                salary: null,
                city: "",
                email: ""
            }
        }
    }

    handleDelete = (employee) => {
        const newEmployees = this.state.employees.filter((emp) => {
            return emp.email !== employee.email
        });
        this.setState({ employees: newEmployees })

    }
    handleChange = (e) => {
        const newEmployee = { ...this.state.employee };
        newEmployee[e.target.name] = e.target.value;
        this.setState({ employee: newEmployee })
    }
    handleSubmit = () => {
        const newEmployees = [...this.state.employees];
        newEmployees.push(this.state.employee);
        this.setState({ employees: newEmployees });
        this.handleClearForm();
    }
    handleClearForm = () => {
        const newEmployee = {
            id: null,
            name: "",
            age: null,
            designation: "",
            department: "",
            salary: null,
            city: "",
            email: ""
        }
        this.setState({ employee: newEmployee })
    }

    render() {
        return <div>
            <h2>Welcome to EmployeeManagement Component </h2>
            <EmployeeForm
                employeeObject={this.state.employee}
                handleChangeFunc={this.handleChange}
                handleSubmitFunc={this.handleSubmit}
            />
            <hr />
            <EmployeeTable
                employeeDetails={this.state.employees}
                handleDeleteFunc={this.handleDelete} />
        </div>

    }
}

export default EmployeeManagement;