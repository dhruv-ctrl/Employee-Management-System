import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const CreateTask = () => {

    const [userdata,setUserdata] = useContext(AuthContext)

    const [task_title, setTask_title] = useState('')
    const [task_date, setTask_date] = useState('')
    const [assignTo, setAssignTo] = useState('')
    const [category, setCategory] = useState('')
    const [task_description, setTask_description] = useState('')

    const [newTask, setNewTask] = useState({})


    const submitHandler = (e)=>{
        e.preventDefault();

        setNewTask({task_title,task_date,category,task_description,active:false, completed:false, failed:false,new:true})

        const data = userdata;
        data.forEach(function(elem){
            if(elem.firstname == assignTo){
                elem.tasks.push(newTask);
                elem.taskCounts.new +=  1;
            }
        })
        setUserdata(data)

        console.log(data)

        setTask_title('')
        setTask_date('')
        setAssignTo('')
        setCategory('')
        setTask_description('')

    }
  return (
    
   
       <div className='p-5 mt-8  bg-[#1c1c1c] rounded'>
       <form
       onSubmit={(e)=>{submitHandler(e)}} className='flex flex-wrap justify-between items-center'>
        <div className='w-1/2'>
        <div>
            <h3 className='text-sm  text-gray-300 mb-0.5' >Task Title</h3>
            <input 
            value ={task_title}
            onChange={(e)=>{
                setTask_title(e.target.value)
            }}
            className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-1 border-gray-400 mb-4" type ="text" placeholder='Enter task title'>
            </input>
        </div>

        <div>
            <h3 className='text-sm  text-gray-300 mb-0.5'>Date</h3>
            <input
            value ={task_date}
            onChange={(e)=>{
                setTask_date(e.target.value)
            }}
            className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-1 border-gray-400 mb-4" type = "date"></input>
        </div>
        <div>
            <h3 className='text-sm  text-gray-300 mb-0.5'>Assign to</h3>
            <input
            value ={assignTo}
            onChange={(e)=>{
                setAssignTo(e.target.value)
            }}
            className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-1 border-gray-400 mb-4" type = "text" placeholder='Employee name'></input></div>
        <div>
            <h3 className='text-sm  text-gray-300 mb-0.5'>Category</h3>
            <input 
            value ={category}
            onChange={(e)=>{
                setCategory(e.target.value)
            }}
            className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4" type = "text " placeholder='Design, Development etc...'></input>
        </div>
        </div>

        <div className='w-2/5 flex flex-col items-start '>
            <h3 className='text-sm  text-gray-300 mb-0.5' >Description</h3>
            <textarea 
            value ={task_description}
            onChange={(e)=>{
                setTask_description(e.target.value)
            }}
            className=' w-full h-52 text-sm py-2 px-4 rounded outline-none bg-transparent border-[1px] border-gray-400' placeholder='Detailed description task (max. 500 words)'></textarea>
            <button className='bg-emerald-400 hover:bg-emerald-600 rounded mt- w-full text-sm py-3 px-5 mt-4 '>Create Task</button>
       </div>
        </form>
       </div>

  )
}

export default CreateTask