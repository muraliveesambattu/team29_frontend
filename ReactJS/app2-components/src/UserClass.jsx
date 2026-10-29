import { Component } from "react"

class UserClassComp extends Component {
    constructor() {
        super();
        this.state = {
            message: "Welcome to User Class Component !!",
            welcome:"Welcomet o Class Component , I am coming from State !!!!",
            userInfo:{
                fname:"Ram",
                lname:"Krishna"
            },
            allUsers:["Student1","Student2","Student3","Student4","Student5"]
        }
    }

    render() {
        return <div>
            <button onClick={()=>{this.setState({message:"This is going to New Message after I click"})}}>Change Message</button>
            <h3>{this.state.message}</h3>
            <h3>{this.state.welcome}</h3>
            <hr />
            <button onClick={()=>{this.setState({userInfo:{fname:"Radha",lname:"Ram Kumar"}})}}>Change User Details</button>
            <ul>
                <li>{this.state.userInfo.fname}</li>
                <li>{this.state.userInfo.lname}</li>
            </ul>
            <hr />
            <button onClick={()=>{this.setState({allUsers:["Rashu","Sam","Rahim","Kiran","Kumar"]})}}>Change All UserNames</button>
            <ul>
                {this.state.allUsers.map(function (user){
                    return <li>{user}</li>
                })}
            </ul>
        </div>
        
    }
}

export default UserClassComp 

// To declaer any variables , objects & arrays we use useState hook in functional Component 
// To declare any variables , objects & arrays we use state in class Components 

// what is statefull component or what is stateless components 