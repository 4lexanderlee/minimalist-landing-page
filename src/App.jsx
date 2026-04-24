import './index.css';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Benefits from './components/Benefits';
import ProductCarousel from './components/ProductCarousel';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import StickyWA from './components/StickyWA';
import Cart from './components/Cart';

export default function App() {
  return (
    <CartProvider>
      <Navbar />
      <Cart />
      <main>
        <Hero />
        <Benefits />
        <ProductCarousel />
        <Pricing />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
      <StickyWA />
    </CartProvider>
  );
}
