import React from 'react'

const NewTask = ({data}) => {
  return (
    <div className='h-full flex-shrink-0 w-[300px] bg-yellow-400 p-5 rounded-xl'>
            <div className='flex justify-between items-center '>
                <h3 className='font-semibold text-xl px-3 py-1 bg-yellow-600 rounded'>{data.category}</h3>
                <h4 className='text-sm font-semibold'>{data.task_date}</h4>
            </div>
            <h2 className='text-3xl font-semibold mt-5'>{data.task_title}</h2>
            <p className='text-sm mt-2'>{data.task_description}</p>
            <div className='mt-4 '>
                <button className='bg-orange-500'>Accept</button>
            </div>
        </div>
  )
}

export default NewTask