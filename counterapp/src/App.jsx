import {useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  let [counter , setCounter] = useState(15)
  //let counter = 15;
  const addvalue=() =>{
    if(counter >=0 && counter <20){
      
      setCounter(counter+1)
      console.log(counter+1)
      
    }
    else{
console.log("Limit exceed")
    }
    
      
  }
  const removeval = () =>{
    if(counter>0){
      setCounter(counter-1)
    console.log(counter-1)
    }
    else{
console.log("Cant decrease more")
    }
    
  }

  return (
    <>
    <h1>Pankaj kurmi</h1>
    <h2>Counter Value :{counter}</h2>
    <button
    onClick={addvalue}
    >Increase</button>
    <br />
    <br />
    <button
    onClick={removeval} >Decrease</button>

    </>
  )
}

export default App
