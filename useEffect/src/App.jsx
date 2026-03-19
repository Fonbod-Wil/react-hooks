
import React, { useState, useEffect } from 'react'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  useEffect(()=>{

    setTimeout(()=>{

       setCount((count)=> count+1)

    }, 2000)

  }, [count]) // with count that is pass as dependency 
  // each time that count changes the callback function will run
 

  return (
    <>
    <h1>I ' ve rendered {count} times</h1>
      
    </>
  )
}

export default App
