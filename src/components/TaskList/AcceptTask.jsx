import React from 'react'

const AcceptTask = ({data}) => {
  return (
    
    <div className='h-full flex-shrink-0 w-[300px] bg-orange-400 p-5 rounded-xl'>
            <div className='flex justify-between items-center '>
                <h3 className='font-semibold text-xl px-3 py-1 bg-orange-600 rounded'>{data.category}</h3>
                <h4 className='text-sm font-semibold'>{data.task_date}</h4>
            </div>
            <h2 className='text-3xl font-semibold mt-5'>{data.task_title}</h2>
            <p className='text-sm mt-2'>{data.task_description}</p>
            <div className='mt-4 flex justify-between'>
                <button className='px-2 py-1 bg-green-500 text-sm'>Mark as Completed</button>
                <button  className='px-2 py-1 bg-red-500 text-sm'>Mark as Failed</button>

            </div>
        </div>
  )
}

export default AcceptTask