import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import Header from './components/Header'
import ProjectCard from './components/ProjectCard'
import Foot from './components/Foot'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
  <Header/>
      <Routes>
        <Route path='/' element={<LandingPage/>}/>
        <Route path='/' element={<ProjectCard/>}/>
      </Routes>
     <Foot/>
    </>
  )
}

export default App
