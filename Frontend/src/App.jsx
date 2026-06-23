import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Products from './pages/Products'
import Admin from './pages/Admin'

const App = () => {
  return (
    <Routes>
      <Route path='/' element={<Products />} />
      <Route path='/products' element={<Products />} />
      <Route path='/admin' element={<Admin />} />
    </Routes>
  )
}

export default App