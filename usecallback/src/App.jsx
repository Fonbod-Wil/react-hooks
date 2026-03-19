import React, {useState, useCallback} from 'react'
import Header from './components/header'
import './App.css'

function App() {

const [count, setCount] = useState(0) 
const newFxn = useCallback(()=>{

},[])

  return (
    <>
       <Header newFxn={newFxn} />
      <h1>{count}</h1>
      <button onClick={()=>setCount(prev => prev + 1)}>Increase</button>
    </>
  )
}

export default App
