import useLocalStorage from './hooks/useLocalStorage'

//import { useState } from 'react'
import './App.css'


function App() {

  const [name, setName] = useLocalStorage('username', '')
  
  return (
    <>
     
      <input type="text" value={name} placeholder='Enter your name'
      onChange={(e) => setName(e.target.value)} />
       <h1>Hello {name}</h1>
      
    </>
  )
}

export default App
