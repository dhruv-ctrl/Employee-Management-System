import React, { useState } from 'react'

const Header = (props) => {

  // const [username, setUsername] = useState('')
  // if(!data){
  //   setUsername('Admin')
  // }
  // else{
  //   setUsername(data.firstname)
  // }

  const logOutUser = ()=>{
    localStorage.setItem('loggedInUser','')
    props.changeUser('')

  }



  return (
    <div className='flex justify-between align-end'>
        <h1 className='text-2xl font-medium'>Hello, <br/> <span className='text-3xl semibold '> username 👋🏻 </span></h1>
        <button onClick = {logOutUser} className=' bg-red-600 text-white px-5 py-2 rounded text-lg font-medium '>Log Out</button>
    </div>
  )
}

export default Header