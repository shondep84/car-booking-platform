import { Routes, Route } from 'react-router-dom'
import ScrollToTop from "./components/ScrollToTop";
import NavBar from './components/NavBar'
import Home from './pages/Home'
import About from './pages/About'
import Cars from './pages/Cars'
import CarDetails from './pages/CarDetails'
import Booking from './pages/Booking'
import Services from './pages/Services'
import Contact from './pages/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <ScrollToTop />
      <NavBar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/cars" element={<Cars />} />
          <Route path="/cars/:id" element={<CarDetails />} />
          <Route path="/cars/booking/:id" element={<Booking />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;