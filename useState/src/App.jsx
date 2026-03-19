import { useState } from 'react'


function App() {
  
  const [car, setCar] = useState({
    brand: "Fereari",
    model: "F-100",
    year: 2022,
    price: 10000,
    color: "Red",
  })
  const changeColor = ()=>{
    setCar((prev)=>({
      ...prev,
      color: "purple"
    }))
  }





  //const [color, setColor] = useState('Red')
  //const changeColor = () =>{
   /// setColor('Blue')
 // }

  return (
    <>
    <h1>My {car.brand}</h1>
    <h2>It is a {car.color} {car.model} from {car.year}</h2>
    <button onClick={changeColor}>Blue</button>


    {/*<h1> my favorite color is {color}!</h1>
    <button onClick={changeColor}>Blue</button>
      */ }
   
    </>
  )
}

export default App
