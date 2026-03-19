
import './App.css'
  import React, { useRef, useEffect, useState  } from 'react'
function App() {
  const inputRef = useRef()
  //const [value, setValue] = useState(0)
  //const count = useRef(0)

  const btnClick = () => {
    console.log(inputRef.current.value)
    inputRef.current.style.background = "gold"
  }

  //useEffect(()=>{
   // count.current = count.current + 1
 // })


  return (
    <>
    <input type="text" ref={inputRef} />
    <button onClick={btnClick}>Link</button>
    {/*<button onClick={()=>{setValue((prev)=>prev + 1)}}>increase</button>
     <h1>{value}</h1>
      <button onClick={()=>{setValue((prev)=>prev - 1)}}>decrease</button> */}
    
    </>
  )
}

export default App
