import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const SignUp = () => {
  let [state,setState]=useState({
        Uname:"",
        email:"",
        password:""
        
    })

    let {Uname,email,password}=state
    let handleChange=(e)=>{
       
        let {name,value}=e.target

        setState({...state,[name]:value})

    }

    let navigate=useNavigate()

    let handleSubmit=async(x)=>{
        x.preventDefault()

       try{
        let payload={Uname,email,password}

       await axios.post("http://localhost:3000/users",payload)
        navigate("/login")

       }catch(err){
        console.log(err);
        
       }
        

    }

  return (
    <div className='flex justify-evenly items-center mt-20'>
      <div className=' p-3 h-[380px] rounded-4xl w-[320px] shadow-2xl'>
        <h1 className='font-bold flex text-2xl justify-center text-black  mb-5 mt-5 '>Register</h1>
        <form onSubmit={handleSubmit} id='registerForm' action="" >
          <input className='p-2 rounded-xl outline-none border-gray-500 border-1 mt-2 w-full' type="text" name="Uname"  id="Uname" onChange={handleChange} placeholder="Enter Username" required />
          <input className='p-2 rounded-xl outline-none border-gray-500 border-1 mt-2 w-full' type="email" name="email" id="mail" onChange={handleChange} placeholder="Enter your mail ID"  />
          <input className='p-2 rounded-xl outline-none border-gray-500 border-1 mt-2 w-full' type="password" name="password" id="password" onChange={handleChange} placeholder="Enter Password"  minLength={8}/>
          <div className='flex justify-center items-center'>
            <button className='w-[280px] h-[50px] p-2 bg-blue-500 rounded-2xl mt-3 mb-5 align-middle hover:bg-blue-600 cursor-pointer' type="submit" >Register</button>
          </div>
        </form>
        <p id="message" className="message"></p>
        <div className="link flex justify-center items-center">
          <p>Already have an account? <Link to="/login"><span className='text-blue-900'>Login Here</span></Link></p>
        </div>
      </div>
    </div>
  )
}

export default SignUp