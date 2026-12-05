import { Component } from 'react'

export default class EmployeeForm extends Component {

    render() {
        const { id, name, age, designation, department, salary, city, email } = this.props.employeeObject
        const {handleChangeFunc ,handleSubmitFunc } = this.props
        return (
            <>
                <div>EmployeeForm</div>

                <form>
                    <label>Employee ID:</label>
                    <input type="number" name="id" value={id} onChange={(e)=>{handleChangeFunc(e)}}/>
                    <br />

                    <label>Name:</label>
                    <input type="text" name="name" value={name} onChange={(e)=>{handleChangeFunc(e)}}/>
                    <br />

                    <label>Age:</label>
                    <input type="number" name="age" value={age} onChange={(e)=>{handleChangeFunc(e)}}/>
                    <br />

                    <label>Designation:</label>
                    <input type="text" name="designation" value={designation} onChange={(e)=>{handleChangeFunc(e)}}/>
                    <br />

                    <label>Department:</label>
                    <input type="text" name="department" value={department} onChange={(e)=>{handleChangeFunc(e)}}/>
                    <br />

                    <label>Salary:</label>
                    <input type="number" name="salary" value={salary} onChange={(e)=>{handleChangeFunc(e)}}/>
                    <br />

                    <label>City:</label>
                    <input type="text" name="city" value={city} onChange={(e)=>{handleChangeFunc(e)}}/>
                    <br />

                    <label>Email:</label>
                    <input type="email" name="email" value={email} onChange={(e)=>{handleChangeFunc(e)}}/>
                    <br />

                    <button type="button" onClick={handleSubmitFunc}>Submit</button>
                    <button type="reset">Reset</button>

                </form>
            </>
        )
    }
}
