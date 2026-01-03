import React, { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './Login'
import Signup from './Signup'
import Landing from './Landing'
import axios from 'axios'




const App = () => {

    const [list, setlist] = useState()


    useEffect(function () {
       axios.post("http://localhost:500/idea").then(function (retdata) {
            setlist(retdata.data)
           })
    },[])

    return (
        <BrowserRouter>
            <Routes>
                <Route path='/' element={<Login list={list} setlist={setlist} />}></Route>
                <Route path='/signup' element={<Signup list={list} setlist={setlist} />}></Route>
                <Route path='/landing' element={<Landing />}></Route>
            </Routes>
        </BrowserRouter>

    )
}

export default App