import { useState } from 'react'
import './App.css'

function App() {
  let [counter, setCounter] = useState(15)

  const addValue = () => {
    //counter = counter +1
    //setCounter(counter)
    if(counter >= 20) return;
    setCounter(counter +1)

    setCounter(counter +1)
    setCounter(counter +1)
    setCounter(counter +1)
    /* 
    
    


    set counter(prevCounter => prevCounter + 1)
    set counter(prevCounter => prevCounter + 1)
    set counter(prevCounter => prevCounter + 1)
    */
  }

  const removeValue = () => {
    if(counter <=0) return;
    setCounter(counter - 1)
  }

  return (
    <>
    <h1> This is kinda interesting </h1>
    <h2> counter value: {counter}</h2>

    <button onClick ={addValue}>
       Add value: {counter}</button>
    <br/>
    <button onClick = {removeValue}> 
      remove value: {counter}</button>

    </>
  )
}

export default App
