import React from 'react'
import Header from '../other/Header'
import TaskList from '../other/TaskList'
import Tasklist from '../Task/Tasklist'

function EmployeeDashboard(props) {
//console.log(data)
  return (
    <div className='p-10 bg-gray-900 h-screen'>
      <Header changeUser = {props.changeUser}  data = {props.data}/>
      <TaskList data = {props.data} /> 
      <Tasklist data = {props.data} />
    </div>
  )
}

export default EmployeeDashboard
