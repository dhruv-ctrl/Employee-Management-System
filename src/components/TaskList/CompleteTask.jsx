import React from 'react'

const CompleteTask = ({data}) => {
  return (
    <div className='h-full flex-shrink-0 w-[300px] bg-blue-400 p-5 rounded-xl'>
            <div className='flex justify-between items-center '>
                <h3 className='font-semibold text-xl px-3 py-1 bg-blue-600 rounded'>{data.category}</h3>
                <h4 className='text-sm font-semibold'>{data.task_date}</h4>
            </div>
            <h2 className='text-3xl font-semibold mt-5'>{data.task_title}</h2>
            <p className='text-sm mt-2'>{data.task_description}</p>
            <div className='mt-4 '>
                <button className=' w-full bg-green-500'>Completed</button>

            </div>
        </div>
  )
}

export default CompleteTask