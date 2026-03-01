import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import FilmGrain from './components/FilmGrain'
import RippleEffect from './components/RippleEffect'
import SnowEffect from './components/SnowEffect'
import Home from './pages/Home'
import Introduction from './pages/Introduction'
import Story from './pages/Story'
import Cast from './pages/Cast'
import Staff from './pages/Staff'
import Theater from './pages/Theater'
import News from './pages/News'

function App() {
  const location = useLocation()

  return (
    <>
      <FilmGrain />
      <RippleEffect />
      <SnowEffect />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/introduction" element={<Introduction />} />
          <Route path="/story" element={<Story />} />
          <Route path="/cast" element={<Cast />} />
          <Route path="/staff" element={<Staff />} />
          <Route path="/theater" element={<Theater />} />
          <Route path="/news" element={<News />} />
        </Routes>
      </AnimatePresence>
    </>
  )
}

export default App
