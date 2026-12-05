
import './App.css'
import { CondtionalRendering } from './CondtionalRendering'
import UserForm from './UserForm'
import UserManagement from './UserManagement'
// import UserComp from './Student'
// import StudentDetails from './StudentDetails'
// import UserManagement from './UserManagement'
// import UserClassComp from './UserClass'
// import User from './User'
// import Xyz, { Student, Student1, Student2 } from './Student';
function App() {

  return (
    <div>
      <h2>Welcome to 2nd Project</h2>
      {/* <Student/>
      <Student1/>
      <Student2/>
      <Xyz/> */}
      {/* <User/> */}
      {/* <UserComp/> */}
      {/* <UserComp/> */}
      {/* <UserClassComp/> */}
      {/* <StudentDetails/> */}
      <UserManagement/>
      {/* <UserForm/> */}
      {/* <CondtionalRendering/> */}
    </div>
  )
}

export default App

// import Abc, { Student } from './Student';
// Abc is default export in './Student'
// { Student } is not default export 
// Component has to be exported . 
// A default exported component can have any name 
// Always React Component has to return Single Element Only ...
// All the inside React Component can be wrapped with div or <> element 