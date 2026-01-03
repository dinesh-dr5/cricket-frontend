import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

const Landing = () => {
  var data = useLocation()

  var [score, setscore] = useState(0)
  var [wickets, setwickets] = useState(0)
  var [balls, setballs] = useState(0)
  var [overs, setovers] = useState(0)

  useEffect(function () {
    if (balls >= 6) {
      setovers(overs + 1)
      setballs(0)

    }
  }, [balls])

  const addscore = (runs) => {
    setscore(score + runs)
    setballs(balls + 1)
  }

  const reset = (reset) => {
    setscore(reset)
    setballs(reset)
    setwickets(reset)
    setovers(reset)
  }

  return (
    <div className='bg-blue-200 flex justify-center items-center h-[750px]'>
      <div className=' bg-white rounded-md' >
        <div className='flex-col space-y-4 space-x-2 font-bold'>
          <h1 className='p-1'>Hello !!! {data.state.user}</h1>
          <h1 className='underline'>CRICKET SCORE BOARD</h1>
          <h1 className='border border-black  rounded-md p-1  w-28'>Score : {score}</h1>
          <h1 className='border border-black  rounded-md p-1  w-28'>Wickets : {wickets}</h1>
          <h1 className='border border-black  rounded-md p-1  w-28'>Balls : {balls}</h1>
          <h1 className='border border-black  rounded-md p-1  w-28'>Overs : {overs}</h1>
        </div>
        <div className='flex m-4 flex-wrap' >
          <button onClick={() => addscore(1)} className='hover:bg-black hover:text-white border border-black p-1 m-1 rounded-md'>1 Runs</button>
          <button onClick={() => addscore(2)} className='hover:bg-black hover:text-white border border-black p-1 m-1 rounded-md'>2 Runs</button>
          <button onClick={() => addscore(3)} className='hover:bg-black hover:text-white border border-black p-1 m-1 rounded-md'>3 Runs</button>
          <button onClick={() => addscore(4)} className='hover:bg-black hover:text-white border border-black p-1 m-1 rounded-md'>4 Runs</button>
          <button onClick={() => addscore(6)} className='hover:bg-black hover:text-white border border-black p-1 m-1 rounded-md'>6 Runs</button>
          <button onClick={() => setwickets(wickets + 1)} className='hover:bg-black hover:text-white border border-black p-1 m-1 rounded-md'>Wickets</button>
          <button onClick={() => reset(0)} className='hover:bg-black hover:text-white border border-black p-1 m-1 rounded-md'>Reset</button>
        </div>
      </div>
    </div>
  )
}

export default Landing


