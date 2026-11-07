import Navbar from './components/Navbar.jsx';
import FloatingWhatsApp from './components/FloatingWhatsApp.jsx';
import Hero from './sections/Hero.jsx';
import Services from './sections/Services.jsx';
import Portfolio from './sections/Portfolio.jsx';
import Why from './sections/Why.jsx';
import Process from './sections/Process.jsx';
import Contact from './sections/Contact.jsx';
import Footer from './sections/Footer.jsx';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Services />
        <Portfolio />
        <Why />
        <Process />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
