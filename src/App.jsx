import { BrowserRouter, Route, Routes } from "react-router-dom"
import Footer from "./components/layout/Footer"
import NavBar from "./components/layout/Navbar"
import Home from "./pages/Home"
import AboutUs from './pages/AboutUs'
import Pricing from './pages/Pricing'
import Product from './pages/Product'
import Contact from './pages/Contact'

function App() {
  return (
    <>

    <BrowserRouter> 
      <NavBar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/product" element={<Product />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer/>

    </BrowserRouter>

    </>
  )
}

export default App