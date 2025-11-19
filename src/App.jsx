import { useState } from 'react'
import './App.css'
import Footer from './components/layout/Footer/Footer'
import Header from './components/layout/Header/Header'
import LandingPage from './components/pages/LandingPage/LandingPage'
import PokemonPage from './components/pages/PokemonPage/PokemonPage'

function App() {

  const [show,setShow] = useState(false)

  return (
    <div className='full-body-container'>
      <Header/>
      <div className="body-container">
        {!show && <LandingPage onStart={() => setShow(true)} />}
        {show && <PokemonPage />}
      </div>
      <Footer/>
    </div>
  )
}

export default App
