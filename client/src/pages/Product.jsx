import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api, lkr } from '../lib/api.js';
import { useCart } from '../context/CartContext.jsx';
export default function Product() {
  const { slug } = useParams();
  const { add } = useCart();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [vi, setVi] = useState(0);
  const [qty, setQty] = useState(1);
  useEffect(() => { api(`/products/${slug}`).then(setData).catch((e) => setError(e.message)); }, [slug]);
  if (error) return <p role="alert" className="pt-28 px-5">{error}</p>;
  if (!data) return <p className="pt-28 px-5">Loading…</p>;
  const p = data.product, v = p.variants[vi];
  return (
    <main className="max-w-7xl mx-auto px-5 pt-28 grid md:grid-cols-2 gap-10">
      <div className="aspect-square bg-vanilla">{p.images[0] && <img src={p.images[0].url} alt={p.name} className="w-full h-full object-cover" />}</div>
      <div>
        <h1 className="h-display text-4xl md:text-6xl">{p.name}</h1>
        <p className="mt-4">{p.description}</p>
        <div className="mt-6 flex flex-wrap gap-2">{p.variants.map((x, i) => <button key={x.label} onClick={() => setVi(i)} className={`btn ${i === vi ? 'btn-primary' : 'btn-ghost'}`}>{x.label}</button>)}</div>
        <p className="mt-4 text-2xl font-display">{v?.price ? lkr(v.price) : 'Price coming soon'}</p>
        <div className="mt-4 flex items-center gap-3"><button className="btn btn-ghost !px-4" onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease">−</button><span>{qty}</span><button className="btn btn-ghost !px-4" onClick={() => setQty(qty + 1)} aria-label="Increase">+</button></div>
        <button disabled={!p.inStock || !v?.price} className="btn btn-primary mt-6 disabled:opacity-40" onClick={() => add({ productId: p._id, name: p.name, variant: v.label, price: v.price, image: p.images[0]?.url }, qty)}>{p.inStock ? 'Add to Cart' : 'Out of stock'}</button>
        {!!p.allergens.length && <p className="mt-6 text-sm"><b>Allergens:</b> {p.allergens.join(', ')}</p>}
      </div>
    </main>
  );
}
