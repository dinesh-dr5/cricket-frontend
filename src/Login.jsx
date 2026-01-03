import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'


const Login = (props) => {

  var navigate = useNavigate()
  const [euser, seteuser] = useState("")
  const [epass, setepass] = useState("")
  const [reuser, setreuser] = useState(true)
     const [show, setshow] = useState(false)
  

  var list = props.list

  const check = () => {

     var userfound=false

    list.forEach(function (item) {
     
      if (item.user === euser && item.pass == epass) {
        console.log("login successfully")
        navigate("/landing",{state:{user:euser}})
        userfound=true
        
      }
     })
     
      if(userfound===false){
        console.log("login failed")
        setreuser(false)
      }
  }

  return (
    <div className='flex  bg-blue-900 justify-center items-center h-[750px]'>
      <div className='bg-white  m-5 p-4 rounded-md  h-[350px] w-[320px]'>
        <h1 className='font-bold text-xl mb-4 m-2'>WELCOME TO LOGIN PAGE</h1>

        {
          reuser ? <h1 >I THINK YOU DO LIKE THE WEBSITE :)</h1> : <h1 className='  text-red-600'>PLEASE SIGNUP BEFORE LOGIN</h1>
        }

        <input required onChange={(e)=>seteuser(e.target.value)} type="text" placeholder='username' className=' m-2 border border-black mt-5 p-1 rounded-md' /><br />
        <div className='  m-2 flex border border-black rounded-md  mt-5 p-1 w-48'>
          <input required onChange={(e)=>setepass(e.target.value)}  type={show?'text':'password'} placeholder='password' className='inline w-36  focus:outline-none'/><br />
        <button onClick={()=>{setshow(!show)}}>{show?'Hide':'Show'}</button> 
        </div>
        <button onClick={check} className='mt-5   m-2 border border-black  p-1 rounded-md'>Login</button>

        <div className='flex mt-5   m-2'>
          <h1>Don't have an account?</h1>
          <p className='text-red-600 underline'><Link to={"/signup"}>Signup</Link></p>
        </div>
      </div>
    </div>
  )
}

export default Login