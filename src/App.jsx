import {useEffect, useState } from 'react'

import './App.css'

function App() {
  const [time, setTime]=useState(new Date());
 
  useEffect(()=>{
    const interval = setInterval(()=>{
      setTime(new Date())
    },1000)
    return ()=>clearInterval(interval);
  },[])

  

  const hours= time.getHours();
  const seconds = time.getSeconds()
  const minutes = time.getMinutes();
  const ampm = hours >= 12 ? 'PM' : 'AM';
const formattedTime = `${hours % 12 || 12}:${minutes.toString().padStart(2,'0')}:${seconds.toString().padStart(2,'0')} ${ampm}`;
  const formattedDate = `${time.getDate()}/${time.getMonth() + 1}/${time.getFullYear()}`;

  return (
    <>
    <button className="
      border-of-clock bg-[#EB9100] 
      border-2 flex flex-col rounded-xl 
      justify-center align items-center 
         w-fit p-5 
      
      " >

        <div className="clock border w-fit
        p-3 rounded-2xl text-[32px] text-center font-black ">{formattedTime}</div>

        <div className="Data font-semibold text-2xl">{formattedDate}</div>
      </button>  
    </>
  )
}

export default App
