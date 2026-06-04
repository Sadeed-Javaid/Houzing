import React from 'react'
import Nav from './components/nav'
import Home from './components/home'
import Footer from './components/Footer'

const App = () => {
  return (
    <div>

      <div className="fixed top-0 left-0 w-full z-50">
        <Nav />
      </div>

      <div className="pt-[57px]">
        <Home />
      </div>

      <div>
        <Footer />
      </div>
    </div>
  )
}

export default App