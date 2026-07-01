import React from 'react'

function TaskList({data}) {
  return (
    <div className='flex flex-wrap py-10 justify-between gap-5'>
        <div className='rounded-xl width-[45%] py-6 px-10 bg-red-400'>
            <h1 >{data.taskCounts.newTask}</h1>
            <h2>New Task</h2>
        </div>
         <div className='rounded-xl width-[45%] py-6 px-10 bg-blue-400'>
            <h1 >{data.taskCounts.active}</h1>
            <h2>Active Task</h2>
        </div>
        <div className='rounded-xl width-[45%] py-6 px-10 bg-green-400'>
            <h1 >{data.taskCounts.completed}</h1>
            <h2>Complete Task</h2>
        </div>
        <div className='rounded-xl width-[45%] py-6 px-10 bg-yellow-400'>
            <h1 >{data.taskCounts.failed}</h1>
            <h2>Faild Task</h2>
        </div>
    </div>
  )
}

export default TaskList
