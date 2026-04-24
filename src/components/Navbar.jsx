import { useCart } from '../context/CartContext';
import './Navbar.css';

export default function Navbar() {
  const { count, setOpen } = useCart();

  return (
    <nav className="navbar">
      <div className="navbar-inner container">
        <div className="navbar-logo">
          <img src="/images/logo.png" alt="Nutri Point" className="logo-img" />
          <span className="logo-fallback">NUTRI<span>POINT</span></span>
        </div>

        {/* Cart button */}
        <button
          className="navbar-cart-btn"
          onClick={() => setOpen(true)}
          aria-label="Abrir carrito"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
          </svg>
          {count > 0 && (
            <span className="navbar-cart-badge">{count}</span>
          )}
        </button>
      </div>
    </nav>
  );
}
