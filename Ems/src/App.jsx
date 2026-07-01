import React, { useContext, useEffect, useState } from 'react'
import Login from './Component/Auth/Login'
import EmployeeDashboard from './Component/Dashboard/EmployeeDashboard'
import AdminDashboard from './Component/Dashboard/AdminDashboard'
import { setLocalStorage } from './Utils/LocalStorage'
import { AuthContext } from './Context/AuthProvider'

function App() { 
const [user, setUser] = useState()
 const [loggedInUserData, setLoggedInUserData] = useState(null)
const AuthData = useContext(AuthContext)
//console.log('App.jsx',AuthData)

useEffect(()=>{
    const loggedInUser = localStorage.getItem('loggedInUser')
    
    if(loggedInUser){
      const userData = JSON.parse(loggedInUser)
      setUser(userData.role)
      setLoggedInUserData(userData.data)
      console.log(userData.data)
    }

  },[])

const handleLogin = (email, password) => {
  if (email == "admin@gmail.com" && password == 123) {
    setUser('admin')
    localStorage.setItem('loggedInUser', JSON.stringify({ role: 'admin'}))
  }
  else if(AuthData ){
    const employee = AuthData.employees.find((e)=> email == e.email && password == e.password)
    if(employee){
      setUser('employee')
      setLoggedInUserData(employee)
      localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employee',data:employee }))
    }
  }
else{
    alert("Invalid emial")
  }
}


  return (
    <div className='text-white bg-black h-screen '>
      {!user ? <Login handleLogin={handleLogin} /> : ''}
      {user == 'admin' ? <AdminDashboard changeUser = {setUser} /> : (user == 'employee' ? <EmployeeDashboard changeUser = {setUser}  data = {loggedInUserData} /> : null) }
    </div>
  )
}

export default App
