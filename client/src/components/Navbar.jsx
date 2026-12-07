import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
const links = [['/', 'Home'], ['/shop', 'Shop'], ['/#story', 'Our Story']];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { count } = useCart();
  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-choc/90 backdrop-blur text-cream">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-5 h-16" aria-label="Main">
        <Link to="/" className="font-display text-2xl font-black tracking-tight" onClick={() => setOpen(false)}>Brownie<span className="text-caramel">.</span>Co</Link>
        <ul className="hidden md:flex gap-10 text-sm uppercase tracking-widest">
          {links.map(([to, label]) => <li key={to}><NavLink to={to} className="hover:text-caramel transition-colors">{label}</NavLink></li>)}
        </ul>
        <div className="flex items-center gap-1">
          <Link to="/cart" aria-label={`Cart, ${count} items`} className="relative w-12 h-12 grid place-items-center">
            <ShoppingBag size={22} />
            {count > 0 && <span className="absolute top-1.5 right-1 bg-caramel text-choc text-[11px] font-bold w-5 h-5 rounded-full grid place-items-center">{count}</span>}
          </Link>
          <button className="md:hidden w-12 h-12 grid place-items-center" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>
      {open && (
        <ul className="md:hidden bg-choc border-t border-cocoa px-5 pb-6">
          {links.map(([to, label]) => <li key={to}><Link to={to} onClick={() => setOpen(false)} className="block py-4 text-lg font-display border-b border-cocoa">{label}</Link></li>)}
        </ul>
      )}
    </header>
  );
}
