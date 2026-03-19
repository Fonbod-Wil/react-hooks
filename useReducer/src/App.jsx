import React, { useReducer } from 'react'
import './App.css'

function App() {
  const initialState = { count: 0 }

  // Reducer function
  function reducer(state, action) {
    switch (action.type) {
      case 'increment':
        return { count: state.count + 1 }
      case 'decrement':
        return { count: state.count - 1 }
      case 'input':
        return { count: action.payload }
      default:
        return state
    }
  }

  const [state, dispatch] = useReducer(reducer, initialState)

  return (
    <>
      <h1>Count is {state.count}</h1>
      <button onClick={() => dispatch({ type: 'increment' })}>Increase</button>
      <button onClick={() => dispatch({ type: 'decrement' })}>Decrease</button>

      <input value= {state.count}
      type="number" onChange={(e)=>dispatch({type: 'input', payload:Number(e.target.value)})} />
    </>
  )
}

export default App

