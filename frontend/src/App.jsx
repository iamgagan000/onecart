import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Registration from './pages/Registration.jsx'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'

const App = () => {
  return (
    <>
    <Routes> 
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<Registration />} />
    </Routes>
    </>
  )
}

export default App
