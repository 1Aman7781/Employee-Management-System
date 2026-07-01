import React, { useState } from 'react'

function CreatTask() {

    const [taskTitle , settaskTitle] =  useState('')
    const [date , setdate] =  useState('')
    const [asignto , setAsignTo] =  useState('')
    const [category , setCategory] =  useState('')
    const [description , setdescription] =  useState('')
    const [task , setTask] = useState({})

    function handleSubmit(e){
        e.preventDefault()
        setTask({taskTitle, date, asignto, category, description})
        console.log(task)
        settaskTitle(''),setdate(''),setAsignTo(''),setCategory(''),setdescription('')
    }
    
  return (
     <div className='p-5 bg-[#1c1c1c] mt-5 rounded'>
            <form onSubmit={(e) =>
                handleSubmit(e)
            }
            className='flex flex-wrap w-full items-start justify-between'>
                <div className='w-1/2'>
                    <div>
                        <h3 className='text-sm text-gray-300 mb-0.5'>Task Title</h3>
                        <input 
                        value={taskTitle}
                        onChange={(e) => {
                            settaskTitle(e.target.value)
                        }}
                        className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border border-gray-400 mb-4' type="text" placeholder='Make a UI design'/>
                    </div>
                    <div>
                        <h3 className='text-sm text-gray-300 mb-0.5'>Date</h3>
                        <input 
                        value={date}
                        onChange={(e) => {
                            setdate(e.target.value)
                        }}
                        className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border border-gray-400 mb-4' type="date" />
                    </div>
                    <div>
                        <h3 className='text-sm text-gray-300 mb-0.5'>Asign to</h3>
                        <input 
                        value={asignto}
                        onChange={(e) => {
                            setAsignTo(e.target.value)
                        }}
                        className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border border-[1px border-gray-400 mb-4' type="text" placeholder='employee name' />
                    </div>
                    <div>
                        <h3 className='text-sm text-gray-300 mb-0.5'>Category</h3>
                        <input 
                        value={category}
                        onChange={(e) => {
                            setCategory(e.target.value)
                        }}
                        className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border border-gray-400 mb-4' type="text" placeholder='design, dev, etc' />
                    </div>
                </div>
                <div className='w-2/5 flex flex-col items-start'>
                    <h3 className='text-sm text-gray-300 mb-0.5'>Description</h3>
                    <textarea 
                    value={description}
                        onChange={(e) => {
                            setdescription(e.target.value)
                        }}
                    className='w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border border-gray-400' name="" id=""></textarea>
                    <button className='bg-emerald-500 py-3 hover:bg-emerald-600 px-5 rounded text-sm mt-4 w-full'>Create Task</button>
                </div>
            </form>
        </div>
  )
}

export default CreatTask
