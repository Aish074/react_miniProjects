import { useState, useCallback, useEffect, useRef } from 'react'
import './App.css'

function App() {
  //use state - re renders when slider moves, checkbox toggled, so on
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("")

  //use ref directly refrences the password input box in DOM
  //use to select the text when copy button is clicked
  const passwordRef =  useRef(null)
  
  //useCallback memoizes the passwordGen func
  // only re-creates this function when length, numberAllowed, charAllowed or setPassword changes

  const passwordGen = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if(numberAllowed) str += "0123456789"
    if(charAllowed) str += "!@#$%^&*-_+=[]{}"

    for(let i = 1; i <= length; i++) {
      //char here recieved the index of the array not the char
      let char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char)
    }

    setPassword(pass)
  }, [length, numberAllowed, charAllowed, setPassword])

  //when user clicks copy
  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    window.navigator.clipboard.writeText(password);
  }, [password])
  
  //useEffect — runs passwordGen automatically whenever
  // length, numberAllowed, charAllowed or passwordGen changes
  useEffect(() => { passwordGen()}, 
  [length, numberAllowed, charAllowed, passwordGen])

  return (
    <>
      <div className="container">
        <h1>Password Generator</h1>

        {/* Password display + copy button */}
        <div className="password-box">
          <input
            type="text"
            value={password}
            className="password-input"
            placeholder="Password"
            readOnly
            ref={passwordRef}
          />
          <button
            onClick={copyPasswordToClipboard}
            className="copy-btn"
          >
            Copy
          </button>
        </div>

        {/* Controls */}
        <div className="controls">

          <div className="control-item">
            <input
              type="range"
              min={6}
              max={100}
              value={length}
              onChange={(e) => setLength(e.target.value)}
            />
            <label>Length: {length}</label>
          </div>

          <div className="control-item">
            <input
              type="checkbox"
              defaultChecked={numberAllowed}
              onChange={() => setNumberAllowed(prev => !prev)}
            />
            <label>Numbers</label>
          </div>

          <div className="control-item">
            <input
              type="checkbox"
              defaultChecked={charAllowed}
              onChange={() => setCharAllowed(prev => !prev)}
            />
            <label>Characters</label>
          </div>

        </div>
      </div>
    </>
  )
}

export default App
