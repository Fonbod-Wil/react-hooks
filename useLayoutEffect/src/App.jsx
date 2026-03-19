import { useEffect, useLayoutEffect } from 'react'
import './App.css'

// ── Computed once at module load — completely outside React's render cycle
const randomPowers = Array.from({ length: 4000 }, () => Math.random() ** 10);

function App() {
  useEffect(() => {
    console.log('Message from useEffect')
  }, [])

  useLayoutEffect(() => {
    console.log('Message from useLayoutEffect')
  }, [])

  return (
    <>
      <h2>Test Message</h2>
      {randomPowers.map((value, index) => (
        <li key={index}>
          {value.toFixed(6)}
        </li>
      ))}
    </>
  )
}

export default App