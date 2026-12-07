import { Link } from 'react-router-dom';
export default function Footer() {
  return (
    <footer className="bg-choc text-vanilla/80 mt-24">
      <div className="max-w-7xl mx-auto px-5 py-14 grid gap-10 md:grid-cols-3">
        <div><p className="font-display text-3xl text-cream font-black">Brownie<span className="text-caramel">.</span>Co</p><p className="mt-3 text-sm max-w-xs">Freshly baked, deeply chocolatey brownies.</p></div>
        <nav className="flex flex-col gap-2 text-sm"><Link to="/shop">Shop</Link><Link to="/cart">Cart</Link><Link to="/#story">Our Story</Link></nav>
        <p className="text-sm">Orders via cash on delivery or WhatsApp.</p>
      </div>
      <p className="text-center text-xs py-5 border-t border-cocoa">© {new Date().getFullYear()} Brownie Co.</p>
    </footer>
  );
}
