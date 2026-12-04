import React from 'react'
import {Link, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Agence from './pages/Agence'
import Projects from './pages/Projects'
import Navbar from './components/navigation/Navbar'


const App = () => {
  return (
    <div className='text-white'>

      <Navbar/>
      <Routes>
        <Route path='/' element ={<Home/>}/>
        <Route path='/about-us' element ={<Agence/>}/>
        <Route path='/services' element ={<Projects/>}/>
      </Routes>
    </div>
  )
}

export default App




