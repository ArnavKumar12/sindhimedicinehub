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
        <Route path='/Agency' element ={<Agence/>}/>
        <Route path='/Work' element ={<Projects/>}/>
      </Routes>
    </div>
  )
}

export default App




