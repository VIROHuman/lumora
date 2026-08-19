import { Routes, Route } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import Home from './pages/Home.jsx'
import ProductsPage from './pages/ProductsPage.jsx'
import WhyUsPage from './pages/WhyUsPage.jsx'
import CustomSoftwarePage from './pages/CustomSoftwarePage.jsx'
import UpdatesPage from './pages/UpdatesPage.jsx'
import ContactPage from './pages/ContactPage.jsx'

export default function App() {
  return (
    <div className="site">
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/why-us" element={<WhyUsPage />} />
        <Route path="/custom-software" element={<CustomSoftwarePage />} />
        <Route path="/updates" element={<UpdatesPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
    </div>
  )
}
