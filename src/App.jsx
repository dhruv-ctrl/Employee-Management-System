import React, { useContext, useEffect, useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashborard from './components/DashBoard/EmployeeDashborard'
import AdminDashboard from './components/DashBoard/AdminDashboard'
import { AuthContext } from './context/AuthProvider'
 


const App = () => {

  const [user, setUser] = useState(null)
  const [loggedInUserData, setLoggedInUserData] = useState(null)
  const [userdata,setUserdata] = useContext(AuthContext);

  useEffect(()=>{
    const loggedInUser = localStorage.getItem('loggedInUser')
    if(loggedInUser){
      const userdata = JSON.parse(loggedInUser)
      setUser(userdata.role)
      setLoggedInUserData(userdata.data)
    }
  },[])

  const handleLogin = (email,password)=>{
    if(email == "admin@me.com" && password == '123')
    {
      setUser('admin')
      localStorage.setItem('loggedInUser', JSON.stringify({role: 'admin'}));
    }
    else if(userdata){
      const employee = userdata.find((e)=>e.email==email && e.password == password)
      if(employee){
        setUser('employee')
        setLoggedInUserData(employee)
        localStorage.setItem('loggedInUser', JSON.stringify({role:'employee', data:employee}));
      }
    }
    else{
      alert("invalid credentials")
      console.log("invalid credentials")
    }

  }
   
  

  return (
    <>
      {!user ? <Login  handleLogin = {handleLogin}/> : ''}
      {user=='admin' ? <AdminDashboard  changeUser = {setUser} /> : ''}
      {user == "employee" ? <EmployeeDashborard changeUser = {setUser}  data = {loggedInUserData}/> : ""}
    </>
  )
}

export default App
