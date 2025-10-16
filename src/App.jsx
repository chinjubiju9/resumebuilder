import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import LandingPage from './pages/LandingPage'
import Form from './components/Form'
import ResumeGeneratorPage from './pages/ResumeGeneratorPage'
import History from './pages/History'
import PageNotFound from './pages/PageNotFound'


import { BrowserRouter as Router, Routes, Route, } from 'react-router-dom'
import Swal from 'sweetalert2'
import Steps from './components/Steps'

function App() {
  

  return (
    <>
    
    <Header />

      <Routes>

        <Route path='' element={<LandingPage />} />
        <Route path='/resumeGenerator' element={<ResumeGeneratorPage />} />
        <Route path='/history' element={<History/>} />
        <Route path='/form' element={<Form/>} />
                {/* <Route path='/steps' element={<Steps/>} /> */}

        <Route path='/*' element={<PageNotFound />} />

      </Routes>


      <Footer />

      
    </>
  )
}

export default App
