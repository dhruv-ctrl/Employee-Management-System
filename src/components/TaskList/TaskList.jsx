import React from 'react'
import AcceptTask from './AcceptTask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'
import NewTask from './NewTask'

const TaskList = ({data}) => {
  return (
    <div id = "tasklist" className='w-full h-[55%] mt-10 py-6  overflow-x-auto gap-5  flex justify-start items-center flex-nowrap'>
        {data.tasks.map((e , idx)=>{
          
          if(e.new){
            return <NewTask  key = {idx}   data = {e}/>
          }
          if(e.active){
            return <AcceptTask key = {idx}  data = {e}/>
          }
          if(e.completed){
            return <CompleteTask   key = {idx}   data = {e}/>
          }
          if(e.failed){
            return <FailedTask   key = {idx}  data = {e}/>
          }
        

        })}
        
      
            
       
    </div>
  )
}

export default TaskList