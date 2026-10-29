import { useState } from "react"

function User() {
    const [message, setMessage] = useState("Welcome to User Component from a variable !!!");
    const [userObj, setUserObj] = useState({
        fname: "Ram",
        lname: "Krishna"
    })

    const [allUsers, setAllusers] = useState(["Kiran", "Kumar", "Syam", "KK","CB","AK"])

    // const info = "Some Ifooooo"
    return <>
        <button onClick={() => { setMessage("Hello I am changed when you click !!!") }}>Change Message</button>
        <h2>{message}</h2>
        <button onClick={() => { setUserObj({ fname: "Murali", lname: "VM" }) }}>Change Object</button>
        <ul>
            <li>{userObj.fname}</li>
            <li>{userObj.lname}</li>
        </ul>

        <hr />
        <button onClick={()=>{
            setAllusers(["AAAAA","BBBBBB","CCCCCC"])
        }}>Change Array </button>
        <ul>
            {allUsers.map((val) => {
                return <li>{val}</li>
            })}
        </ul>
    </>
}

export default User