import React, { use } from 'react'
import { useState,useEffect} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import useLocal from './useLocal.jsx'

function App() {
    const [data, settData] = useLocal();
    return (
        <button onClick={()=>settData("hiiiiiiiiiii")}> Button-click me </button>
    )

  
} 
export default App;
