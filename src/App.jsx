import React, { useEffect, useMemo, useState } from 'react';
import ProductArt from './ProductArt.jsx';
import { deliveryFee, promotionDiscount, matchesSearch, sortCatalogue, validateDelivery } from './shopRules.js';

const emptyDelivery = { firstName: '', lastName: '', postalCode: '', address: '', phone: '' };

const money = value => `${value.toFixed(2)} MAD`;
const categories = ['All products', 'Electronics', 'Fashion', 'Home'];
function initialCart() {
  try {
    const data = JSON.parse(localStorage.getItem('jumia-local-cart') || '{}');
    if (!data || Array.isArray(data) || typeof data !== 'object') return {};
    return Object.fromEntries(Object.entries(data).filter(([, n]) => Number.isInteger(n) && n > 0));
  } catch { return {}; }
}
function route() { return location.hash.slice(1) || '/'; }

export default function App() {
  const [path, setPath] = useState(route);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [cart, setCart] = useState(initialCart);
  const [searchInput, setSearchInput] = useState('');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All products');
  const [sort, setSort] = useState('featured');
  const [message, setMessage] = useState('');
  const [form, setForm] = useState({ ...emptyDelivery });
  const [inStockOnly, setInStockOnly] = useState(false);
  const [promoInput, setPromoInput] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');
  const [basketBadge, setBasketBadge] = useState(null);
  const [errors, setErrors] = useState({});
  const [order, setOrder] = useState(null);

  async function loadProducts() {
    setLoading(true); setLoadError(false);
    try {
      const response = await fetch('/products.json');
      if (!response.ok) throw new Error('Catalogue unavailable');
      const data = await response.json();
      if (!Array.isArray(data)) throw new Error('Invalid catalogue');
      setProducts(data);
    } catch { setLoadError(true); }
    finally { setLoading(false); }
  }
  useEffect(() => { loadProducts(); }, []);
  useEffect(() => {
    const onRoute = () => { setPath(route()); setMessage(''); window.scrollTo(0, 0); };
    addEventListener('hashchange', onRoute);
    return () => removeEventListener('hashchange', onRoute);
  }, []);
  useEffect(() => { localStorage.setItem('jumia-local-cart', JSON.stringify(cart)); }, [cart]);
  // Reconcile saved quantities with the current catalogue before showing the cart.
  useEffect(() => {
    if (loading || loadError) return;
    setCart(previous => Object.fromEntries(products.filter(p => p.stock > 0 && previous[p.id])
      .map(p => [p.id, Math.min(previous[p.id], p.stock)])));
  }, [products, loading, loadError]);

  const items = products.filter(p => cart[p.id]).map(p => ({ ...p, quantity: cart[p.id] }));
  const count = items.reduce((sum, p) => sum + p.quantity, 0);
  const subtotal = items.reduce((sum, p) => sum + p.quantity * p.price, 0);
  const delivery = deliveryFee(subtotal, count);
  const discount = promotionDiscount(subtotal, delivery, promoApplied);
  const total = Math.round((subtotal + delivery - discount) * 100) / 100;
  const displayedCount = basketBadge ?? count;
  const visible = useMemo(() => {
    const list = products.filter(p => (category === 'All products' || p.category === category)
      && (!inStockOnly || p.stock > 0) && matchesSearch(p.name, query));
    return sortCatalogue(list, sort);
  }, [products, category, query, sort, inStockOnly]);

  function go(next) { location.hash = next; }
  function add(product) {
    if (product.stock <= (cart[product.id] || 0)) return;
    setBasketBadge(null);
    setCart(previous => ({ ...previous, [product.id]: (previous[product.id] || 0) + 1 }));
    setMessage(`${product.name} added to your cart.`);
  }
  function quantity(product, delta) {
    setBasketBadge(null);
    setCart(previous => {
      const next = { ...previous };
      next[product.id] = Math.min(product.stock, Math.max(1, (next[product.id] || 1) + delta));
      return next;
    });
  }
  function remove(id) {
    setBasketBadge(count);
    setCart(previous => { const next = { ...previous }; delete next[id]; return next; });
  }
  function home() { setQuery(''); setSearchInput(''); setCategory('All products'); setSort('featured'); setInStockOnly(false); go('/'); }
  function search(event) { event.preventDefault(); setQuery(searchInput); go('/'); }
  function applyPromotion(event) {
    event.preventDefault();
    if (promoInput.trim().toUpperCase() !== 'WORKSHOP10') {
      setPromoError('This promotion code is not valid.');
      return;
    }
    setPromoApplied(true);
    setPromoError('');
  }
  function reviewDelivery(event) {
    event.preventDefault();
    const next = validateDelivery(form);
    setErrors(next);
    if (Object.keys(next).length || !items.length) return;
    go('/review');
  }
  function placeOrder() {
    const next = validateDelivery(form);
    setErrors(next);
    if (Object.keys(next).length || !items.length) { go('/checkout'); return; }
    setOrder({ id: 'DEMO-1001', total, count });
    setCart({}); setBasketBadge(null);
    setForm({ ...emptyDelivery });
    setPromoApplied(false); setPromoInput(''); setPromoError('');
    go('/success');
  }
  const product = path.startsWith('/product/') ? products.find(p => p.id === path.split('/')[2]) : null;

  function addButton(p) {
    const full = (cart[p.id] || 0) >= p.stock;
    return <button className="primary add-button" disabled={full} onClick={() => add(p)} aria-label={`Add ${p.name} to cart`}>
      {p.stock === 0 ? 'Out of stock' : full ? 'Stock limit reached' : 'Add to cart'}
    </button>;
  }
  function summary(checkout = false) {
    return <aside className="summary">
      <h2>Order summary</h2>
      <div><span>Items ({count})</span><strong data-testid="cart-subtotal">{money(subtotal)}</strong></div>
      <div><span>Delivery</span><strong data-testid="delivery-fee">{delivery ? money(delivery) : 'Free'}</strong></div>
      <p className="delivery-policy">Delivery is 20 MAD. Free from 500 MAD in items, before discounts.</p>
      <form className="promo-form" onSubmit={applyPromotion}>
        <label htmlFor="promo-code">Promo code</label>
        <div><input id="promo-code" value={promoInput} onChange={e => setPromoInput(e.target.value)} placeholder="Enter a code" /><button type="submit" className="secondary">Apply code</button></div>
      </form>
      {promoError && <p role="alert" className="field-error">{promoError}</p>}
      {promoApplied && <div className="promotion-status"><span role="status">WORKSHOP10 applied</span><button type="button" className="text-button" onClick={() => { setPromoApplied(false); setPromoInput(''); setPromoError(''); }}>Remove code</button></div>}
      {promoApplied && <div><span>Item discount (10%)</span><strong data-testid="promo-discount">−{money(discount)}</strong></div>}
      <div className="summary-total"><span>Total</span><strong data-testid="cart-total">{money(total)}</strong></div>
      <p className="quiet">Workshop checkout. No payment or real delivery.</p>
      {!checkout && <button className="primary full" onClick={() => go('/checkout')}>Continue to checkout</button>}
    </aside>;
  }

  return <>
    <div className="practice-bar">Release 2 · A classroom shop. Every product and order is fictional.</div>
    <header className="header"><div className="header-inner">
      <a href="#/" className="brand" aria-label="Jumia Local home" onClick={home}>jumia<span className="brand-star">★</span><small>LOCAL</small></a>
      <form className="search" onSubmit={search}><label className="sr-only" htmlFor="search">Find products</label><input id="search" type="search" placeholder="Find products, brands and categories" value={searchInput} onChange={e => setSearchInput(e.target.value)} /><button className="primary" type="submit">Find</button></form>
      <a href="#/cart" className="cart-link" aria-label={`Cart (${displayedCount})`}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2 12h11l3-9H6M9 21h.01M18 21h.01" /></svg><span>Cart</span><b data-testid="cart-count">{displayedCount}</b></a>
    </div></header>
    <nav className="category-nav" aria-label="Product categories"><div>{categories.map(c => <button key={c} className={category === c ? 'selected' : ''} aria-pressed={category === c} onClick={() => { setCategory(c); go('/'); }}>{c}</button>)}</div></nav>
    <main className="main">
      {message && <div className="notice" role="status">✓ {message}<a href="#/cart">View cart</a></div>}
      {loading ? <p role="status" className="empty-state">Loading products…</p> : loadError ? <section className="empty-state"><h1>We could not load the shop</h1><p role="alert">The local catalogue could not be loaded.</p><button className="primary" onClick={loadProducts}>Try again</button></section> :
      path === '/' ? <>
        <section className="hero"><div className="hero-copy"><span className="eyebrow">SMALL FINDS. EVERYDAY FAVOURITES.</span><h1>Your next good find<br />is right here.</h1><p>Tech, home essentials and everyday style.<br />A little inspiration for your day.</p><button onClick={() => document.getElementById('catalogue').scrollIntoView({ behavior: 'smooth' })}>Explore the collection</button></div><div className="hero-art" aria-hidden="true"><span className="hero-ring" /><div className="hero-product"><ProductArt product={products[0]} large /></div><span className="hero-label">GOOD FINDS<br /><strong>from 39 MAD</strong></span></div></section>
        <div className="benefits"><span>✓ Free delivery from 500 MAD</span><span>✓ Simple returns practice</span><span>✓ Your cart, saved locally</span></div>
        <section id="catalogue" aria-labelledby="catalogue-heading"><div className="catalogue-heading"><div><span className="eyebrow">CURATED FOR YOUR EVERYDAY</span><h2 id="catalogue-heading">{query ? `Results for “${query}”` : category === 'All products' ? 'Discover your favourites' : category}<small data-testid="result-count">{visible.length} {visible.length === 1 ? 'product' : 'products'}</small></h2></div><label className="sort">Sort by<select aria-label="Order products" value={sort} onChange={e => setSort(e.target.value)}><option value="featured">Recommended</option><option value="price-asc">Price ascending</option><option value="price-desc">Price descending</option></select></label></div>
          <label className="stock-filter"><input type="checkbox" checked={inStockOnly} onChange={e => setInStockOnly(e.target.checked)} /> In stock only</label>
          {visible.length ? <div className="product-grid">{visible.map(p => <article className="product-card" data-testid="product-card" data-product-id={p.id} key={p.id}><a className="product-visual" style={{ background: p.color }} href={`#/product/${p.id}`} aria-label={`View ${p.name}`}><span className="discount">-{Math.round((1-p.price/p.oldPrice)*100)}%</span><ProductArt product={p} /></a><div className="product-copy"><span className="product-category">{p.category}</span><h3><a href={`#/product/${p.id}`}>{p.name}</a></h3><span className="rating"><span aria-hidden="true">★</span> {p.rating} <span className="quiet">/ 5</span></span><div className="prices"><strong data-testid="product-price" data-price={p.price}>{money(p.price)}</strong><del>{money(p.oldPrice)}</del></div>{addButton(p)}</div></article>)}</div> : <div className="empty-state"><h3>No products found</h3><p>Try another search or category.</p><button className="secondary" onClick={home}>Clear filters</button></div>}
        </section>
      </> : path === '/cart' ? <><div className="page-heading"><span className="eyebrow">YOUR GOOD FINDS</span><h1>Shopping cart <small>({count})</small></h1></div>{items.length ? <div className="checkout-layout"><section className="cart-items" aria-label="Cart items">{items.map(p => <article className="cart-item" data-testid="cart-item" key={p.id}><a href={`#/product/${p.id}`} className="cart-art" style={{ background: p.color }}><ProductArt product={p} /></a><div className="cart-copy"><h2>{p.name}</h2><p>{money(p.price)} each</p><div className="quantity"><button aria-label={`Decrease ${p.name} quantity`} disabled={p.quantity === 1} onClick={() => quantity(p,-1)}>−</button><output aria-label={`${p.name} quantity`}>{p.quantity}</output><button aria-label={`Increase ${p.name} quantity`} disabled={p.quantity >= p.stock} onClick={() => quantity(p,1)}>+</button></div><button className="text-button" aria-label={`Remove ${p.name}`} onClick={() => remove(p.id)}>Remove</button></div><strong className="line-total" data-testid="line-total">{money(p.price*p.quantity)}</strong></article>)}<button className="secondary" onClick={() => go('/')}>Continue shopping</button></section>{summary()}</div> : <section className="empty-state"><span className="empty-icon" aria-hidden="true">♧</span><h2>Your cart is empty</h2><p>Good finds are waiting in the collection.</p><button className="primary" onClick={home}>Start shopping</button></section>}</> :
      path === '/checkout' ? <><div className="page-heading"><span className="eyebrow">THE LAST STEP</span><h1>Checkout</h1></div>{!items.length ? <section className="empty-state"><h2>Your cart is empty</h2><button className="primary" onClick={home}>Start shopping</button></section> : <div className="checkout-layout"><form className="checkout-form" onSubmit={reviewDelivery} noValidate><h2>Delivery information</h2><p className="quiet">Use fictional details for this exercise.</p>{Object.keys(errors).length > 0 && <div role="alert" className="form-error">{Object.values(errors).map(e => <p key={e}>{e}</p>)}</div>}<div className="field-grid">{[['firstName','First name'],['lastName','Last name'],['postalCode','Postal code'],['address','Address'],['phone','Phone number']].map(([key,label]) => <label key={key} className={key==='address'?'wide':''}>{label}<input name={key} type={key === 'phone' ? 'tel' : 'text'} value={form[key]} onChange={e => setForm({ ...form,[key]:e.target.value })} aria-invalid={!!errors[key]} aria-describedby={errors[key]?`${key}-error`:undefined} autoComplete="off" />{errors[key]&&<small id={`${key}-error`} className="field-error">{errors[key]}</small>}</label>)}</div><p className="payment-note">Payment: demo mode. No money will be charged.</p><div className="form-actions"><button type="button" className="secondary" onClick={() => go('/cart')}>Cancel checkout</button><button className="primary" type="submit">Review order</button></div></form>{summary(true)}</div>}</> :
      path === '/review' ? <><div className="page-heading"><span className="eyebrow">CHECK BEFORE CONFIRMING</span><h1>Review your order</h1></div>{!items.length ? <section className="empty-state"><h2>Your cart is empty</h2><button className="primary" onClick={home}>Start shopping</button></section> : <div className="checkout-layout"><section className="checkout-form"><h2>Delivery contact</h2><dl className="review-details"><div><dt>Name</dt><dd>{form.firstName} {form.lastName}</dd></div><div><dt>Postal code</dt><dd>{form.postalCode}</dd></div><div><dt>Address</dt><dd>{form.address || 'Not provided'}</dd></div><div><dt>Phone number</dt><dd>{form.phone}</dd></div></dl><button className="text-button" onClick={() => go('/checkout')}>Edit delivery details</button><h2 className="review-items-heading">Your items</h2>{items.map(p => <p key={p.id}>{p.name} × {p.quantity}</p>)}<p className="payment-note">This is a demo order. No payment will be taken.</p><div className="form-actions"><button className="secondary" onClick={() => go('/cart')}>Back to basket</button><button className="primary" onClick={placeOrder}>Confirm demo order</button></div></section>{summary(true)}</div>}</> :
      path === '/success' && order ? <section className="success"><div className="success-tick" aria-hidden="true">✓</div><span className="eyebrow">ALL SET</span><h1>Your demo order is confirmed!</h1><p>Order {order.id}. {order.count} item(s), {money(order.total)}.</p><p className="quiet">This was a workshop simulation. No purchase was made.</p><button className="primary" onClick={home}>Continue shopping</button></section> :
      product ? <><button className="text-button back" onClick={() => go('/')}>Back to products</button><section className="product-detail"><div className="detail-visual" style={{ background: product.color }}><ProductArt product={product} large /></div><div className="detail-copy"><span className="eyebrow">{product.category}</span><h1>{product.name}</h1><p className="rating">★ {product.rating} / 5</p><div className="detail-price"><strong>{money(product.price)}</strong><del>{money(product.oldPrice)}</del></div><p>{product.description}</p><p className="stock" data-testid="product-stock">{product.stock ? `${product.stock} in stock` : 'Out of stock'}</p>{addButton(product)}<p className="quiet">Delivery is 20 MAD, free from 500 MAD in items. A fictional product for learning.</p></div></section></> : <section className="empty-state"><h1>Page not found</h1><button className="primary" onClick={home}>Back to shop</button></section>}
    </main>
    <footer className="footer"><a href="#/" onClick={home} className="footer-brand">jumia<span>★</span> <small>LOCAL</small></a><p>An independent classroom demo inspired by online shopping.<br />Not affiliated with Jumia. No real orders, accounts or payments.</p><span>Built for practice.</span></footer>
  </>;
}
