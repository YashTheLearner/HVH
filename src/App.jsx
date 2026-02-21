import { useState } from 'react'
import { Route, Routes} from 'react-router-dom'
import Home from './pages/home'
import './App.css'
import Layout from './Layout'
import About from './pages/About'
import Contact from './pages/Contact'
import Products from './pages/Products'
import Research from './pages/Research'
import Team from './pages/Team'

function App() {

  return (
    <Routes>
      <Route element={<Layout />} >
        <Route path="/" element={<Home />} />
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/products' element={<Products/>}/>
        <Route path='/research' element={<Research/>}/>
        <Route path='/team' element={<Team/>}/>
      </Route>
    </Routes>
  )
}

export default App
