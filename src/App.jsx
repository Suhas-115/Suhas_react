import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Component from './Component'

function App() {
  //let Counter=5;
 

  return (
    <>
      <h1 className='bg-green-400 rounded-xl'>Tailwind</h1>
      <Component btntext="Visit" imgSrc="https://www.imgonline.com.ua/examples/random-pixels-big.png"/>
      <Component btntext="Click" imgSrc="https://images.unsplash.com/photo-1540553016722-983e48a2cd10?ixlib=rb-1.2.1&amp;ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&amp;auto=format&amp;fit=crop&amp;w=800&amp;q=80"/>
    
    </>
  )
}

export default App
