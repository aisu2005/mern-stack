import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './components/Login'
import { Signup } from './components/Signup'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Data from './components/Data'
import Statebasics from './components/Statebasics'
import Counter from './components/Counter'
import Rename from './components/Rename'
import Cardsget from './components/Cardsget'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar/>           
    <Routes>
      <Route path='/login' element={<Login/>}/>
      <Route path='/signup' element={<Signup/>}/>
      <Route path='/data' element={<Data/>}/>
      <Route path='/statebasics' element={<Statebasics/>}/>  
      <Route path='/counter' element={<Counter/>}/>
      <Route path='/rename' element={<Rename/>}/>
      <Route path='/card' element={<Cardsget/>}/>

    </Routes>
  
    </>
  )
}

export default App
