import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import { lkr } from '../lib/api.js';
export default function Cart() {
  const { items, setQty, remove, subtotal } = useCart();
  return (
    <main className="max-w-4xl mx-auto px-5 pt-28">
      <h1 className="h-display text-5xl">Your Cart</h1>
      {!items.length ? <p className="mt-6">Cart is empty. <Link to="/shop" className="underline">Browse brownies</Link></p> : (
        <>
          <ul className="mt-8 divide-y divide-cocoa/20">
            {items.map((i) => (
              <li key={i.productId + i.variant} className="py-4 flex items-center gap-4">
                <div className="w-20 h-20 bg-vanilla shrink-0">{i.image && <img src={i.image} alt="" className="w-full h-full object-cover" />}</div>
                <div className="flex-1"><p className="font-display text-lg">{i.name}</p><p className="text-sm">{i.variant} · {lkr(i.price)}</p></div>
                <input type="number" min="1" value={i.qty} onChange={(e) => setQty(i, parseInt(e.target.value) || 1)} className="w-16 border border-cocoa/40 bg-transparent p-2" aria-label="Quantity" />
                <button onClick={() => remove(i)} aria-label={`Remove ${i.name}`} className="w-11 h-11 grid place-items-center"><Trash2 size={18} /></button>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-right text-xl font-display">Subtotal: {lkr(subtotal)}</p>
          <div className="text-right mt-4"><Link to="/checkout" className="btn btn-primary">Checkout</Link></div>
        </>
      )}
    </main>
  );
}
