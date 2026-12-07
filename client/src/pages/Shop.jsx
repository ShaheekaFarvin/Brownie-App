import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, lkr } from '../lib/api.js';
export default function Shop() {
  const [products, setProducts] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => { api('/products').then(setProducts).catch((e) => setError(e.message)); }, []);
  return (
    <main className="max-w-7xl mx-auto px-5 pt-28">
      <h1 className="h-display text-5xl md:text-7xl">The Collection</h1>
      {error && <p role="alert" className="mt-6 text-red-700">{error}</p>}
      {!products && !error && <p className="mt-6">Loading…</p>}
      {products && !products.length && <p className="mt-6">No products yet. Add them from the admin dashboard.</p>}
      <div className="mt-10 grid gap-6 grid-cols-2 lg:grid-cols-3">
        {products?.map((p) => (
          <Link key={p._id} to={`/product/${p.slug}`} className="group block">
            <div className="aspect-square bg-vanilla overflow-hidden">{p.images[0] && <img src={p.images[0].url} alt={p.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />}</div>
            <h2 className="mt-3 font-display text-xl">{p.name}</h2>
            <p className="text-sm text-cocoa">{p.variants[0]?.price ? `From ${lkr(p.variants[0].price)}` : 'Price coming soon'}{!p.inStock && ' · Out of stock'}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
