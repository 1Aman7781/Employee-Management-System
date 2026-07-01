import React from 'react'
import Header from '../other/Header'
import CreatTask from '../other/CreatTask'
import AllTask from '../other/AllTask'

function AdminDashboard(props) {
  return (
    <div className='p-10 h-screen w-full'>
      <Header  changeUser = {props.changeUser} />
      <CreatTask />
      <AllTask /> 
    </div>
  )
}

export default AdminDashboard
