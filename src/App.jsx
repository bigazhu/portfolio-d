import { useState } from 'react'
import { HashRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/AboutMe'
import Resume from './pages/Resume'
import Work from './pages/Work'

function App() {
  const [dark, setDark] = useState(false)

  return (
    <HashRouter>
      <div
        className={
          'App min-h-screen flex flex-col ' +
          (dark ? 'dark bg-gray-900 text-gray-100' : 'bg-white text-gray-800')
        }
      >
        <Header dark={dark} onToggleDark={() => setDark(!dark)} />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="/work" element={<Work />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  )
}

export default App
