import React, { useEffect } from 'react'
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation
} from 'react-router-dom'

import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'
import Navbar from './components/Navbar'
import Loader from './components/Loader'
import { useGlobal } from './context/AppContext'

/* 🔥 Route change listener */
const RouteLoader = () => {
  const location = useLocation()
  const { loading, setLoading } = useGlobal()

  useEffect(() => {
    setLoading(true)

    const timer = setTimeout(() => {
      setLoading(false)
    }, 600)

    return () => clearTimeout(timer)
  }, [location])

  return loading && <Loader />
}

const App = () => {
  return (
    <div className="bg-black text-white min-h-screen">
      <Router>

        <RouteLoader /> 

        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

      </Router>
    </div>
  )
}

export default App
