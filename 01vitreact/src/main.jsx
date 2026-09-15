import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import React from 'react'

//React handles the DOM manipulation internally
// JSX way — what you write
const anotherElement = (
  <a href="https://google.com" target= '_blank'> Visit google</a>
)

const anotherUser = "aish"

//→ Creates a React element object internally
//→ createRoot finds #root div in index.html
//→ render() injects your element into the page

// What Babel converts jsx internally into 
const reactElement = React.createElement(
  'a', //html tag type
  {href: 'https://google.com', traget: '_blank'}, //attribute
  'click me to visit google', //children
  anotherUser  //evaluated expression - variable
)
createRoot(document.getElementById('root')).render(
  reactElement
)
