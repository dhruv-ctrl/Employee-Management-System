import React, { useState } from 'react'

const Login = ({handleLogin}) => {

    

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("")


    const SubmitHandler = (e)=>{
        e.preventDefault();
        handleLogin(email,password);
        setEmail("");
        setPassword("");
    }
  return (
    
    <div className='w-screen h-screen flex justify-center items-center '>
        <div className='border-3 rounded border-emerald-500 p-20'>
            <form 
            onSubmit={
                (e)=>{SubmitHandler(e)}
            }
            className='flex flex-col items-center justify-center'>
                <input  
                value = {email}
                onChange={(e)=>setEmail(e.target.value)}
                required 
                className = "text-xl border-emerald-500 rounded-full border-2 px-6 py-2 outline-none   placeholder:text-gray-400" 
                type='email' placeholder='Enter your email'>
                </input>

                <input 
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
                required 
                className = "text-xl border-emerald-500 rounded-full border-2 px-6 py-2 outline-none mt-4 placeholder:text-gray-400" 
                type='password' placeholder='Enter your password'>
                </input>

                <button className=' mt-7 border-none outline-none rounded-full py-2 px-27 bg-emerald-500 text-lg font-semibold ' >Log In</button>

            </form>
        </div>
    </div>
  )
}

export default Login