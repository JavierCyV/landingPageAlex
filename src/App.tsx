import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SobreMi from './components/SobreMi'
import Servicios from './components/Servicios'
import FAQ from './components/FAQ'
import Contacto from './components/Contacto'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SobreMi />
        <Servicios />
        <FAQ />
        <Contacto />
      </main>
      <Footer />
    </>
  )
}
