import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AllTask = () => {

    const [userdata,setUserdata]= useContext(AuthContext)

  return (
    
    <div className=' bg-[#1c1c1c] p-5  mt-10 rounded '>


        <div className='flex items-center justify-between rounded mb-2 bg-red-400 py-2 px-4 pl-22 text-lg font-medium'>
            <h2 className=  ' text-lg font-medium w-2/8'>Employee Name</h2>
            <h3 className=' text-lg font-medium w-2/8'>New Task</h3>
            <h3 className=' text-lg font-medium w-2/8'>Active Task</h3>
            <h3 className='text-lg font-medium w-2/8'> Completed</h3>
            <h3 className=' text-lg font-medium w-2/8'>Failed</h3>
        </div>


        <div >
        {userdata.map(function(elem,idx){
            return <div key = {idx} className='flex items-center justify-between rounded mb-2   border-2 border-emerald-400 py-2 px-4 pl-22 '>
            <h2 className=' text-lg font-medium w-2/8'>{elem.firstname}</h2>
            <h3 className=' text-lg font-medium w-2/8 text-blue-400'>{elem.taskCounts.new}</h3>
            <h3 className='text-lg font-medium w-2/8 text-orange-400'>{elem.taskCounts.active}</h3>
            <h3 className=' text-lg font-medium w-2/8 text-green-300'>{elem.taskCounts.completed}</h3>
            <h3 className=' text-lg font-medium w-2/8 text-red-400'>{elem.taskCounts.failed}</h3>
            </div>
        
        })}
        
        </div>
        
       

    </div>
  )
}

export default AllTask