import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import QuoteForm from './components/QuoteForm';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AiChat from './components/AiChat';

export default function App() {
  return (
    <div className="bg-neutral-950 text-white antialiased">
      <Navbar />
      <Hero />
      <About />
      <Gallery />
      <Testimonials />
      <QuoteForm />
      <Contact />
      <Footer />
      <AiChat />
    </div>
  );
}
