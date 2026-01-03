import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'


const Signup = (props) => {

    const navigate = useNavigate()

    const [euser, seteuser] = useState("")
    const [epass, setepass] = useState("")
    const [show, setshow] = useState(false)


    var list = props.list
    var setlist = props.setlist


    const handelement = () => {
        setlist([...list, { user: euser, pass: epass }])
        navigate("/")
        axios.get(`http://localhost:500/add?username=${euser}&password=${epass}`)
    }

    return (
        <div className='flex bg-blue-900 justify-center items-center h-[750px]' >
            <div className='bg-white m-5 p-4 rounded-md h-[350px] w-[320px]' >
                <h1 className='font-bold text-xl mb-4 m-2'>WELCOME TO SIGNUP PAGE</h1>

                <input onChange={(e)=>seteuser(e.target.value)} type="text" placeholder='new username' className='border border-black mt-5 m2 p-1 rounded-md' /><br />
                <div className='flex border border-black rounded-md  mt-5 m2 p-1 w-48'>
                    <input required onChange={(e)=>setepass(e.target.value)} type={show ? 'text' : 'password'} placeholder='password' className='inline w-36  focus:outline-none' /><br />
                    <button onClick={() => { setshow(!show) }}>{show ? 'Hide' : 'Show'}</button>
                </div>

                <button onClick={handelement} className='border border-black  mt-5 m2 p-1 rounded-md'>Signup</button>

                <div className='flex  mt-5 m2 '>
                    <h1>Do you have already account?</h1>
                    <p className='text-red-600 underline'><Link to={"/"}>Login</Link></p>
                </div>
            </div>
        </div>
    )
}

export default Signup