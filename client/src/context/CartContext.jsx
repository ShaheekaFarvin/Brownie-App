import { createContext, useContext, useEffect, useMemo, useState } from 'react';
const Ctx = createContext(null);
export const useCart = () => useContext(Ctx);
const load = () => { try { return JSON.parse(localStorage.getItem('cart')) || []; } catch { return []; } };
export function CartProvider({ children }) {
  const [items, setItems] = useState(load);
  useEffect(() => { try { localStorage.setItem('cart', JSON.stringify(items)); } catch {} }, [items]);
  const key = (i) => i.productId + '|' + i.variant;
  const add = (item, qty = 1) => setItems((cur) => {
    const found = cur.find((c) => key(c) === key(item));
    return found ? cur.map((c) => (key(c) === key(item) ? { ...c, qty: c.qty + qty } : c)) : [...cur, { ...item, qty }];
  });
  const setQty = (item, qty) => setItems((cur) => cur.map((c) => (key(c) === key(item) ? { ...c, qty: Math.max(1, qty) } : c)));
  const remove = (item) => setItems((cur) => cur.filter((c) => key(c) !== key(item)));
  const clear = () => setItems([]);
  const value = useMemo(() => ({
    items, add, setQty, remove, clear,
    count: items.reduce((s, i) => s + i.qty, 0),
    subtotal: items.reduce((s, i) => s + i.price * i.qty, 0),
  }), [items]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
