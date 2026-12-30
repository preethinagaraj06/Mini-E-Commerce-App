import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Search,
  ShoppingCart,
  Plus,
  Minus,
  X,
  ArrowRight,
  Check
} from 'lucide-react';

import './styles.css';

const products = [
  {
    id: 1,
    name: 'Ceramic Coffee Mug',
    category: 'Home',
    price: 499,
    color: 'cream',
    symbol: '☕',
    description: 'A clean, everyday ceramic mug.'
  },
  {
    id: 2,
    name: 'Canvas Tote Bag',
    category: 'Lifestyle',
    price: 699,
    color: 'sand',
    symbol: '👜',
    description: 'A versatile bag for daily essentials.'
  },
  {
    id: 3,
    name: 'Desk Notebook',
    category: 'Stationery',
    price: 299,
    color: 'blue',
    symbol: '📓',
    description: 'A simple notebook for ideas and plans.'
  },
  {
    id: 4,
    name: 'Steel Water Bottle',
    category: 'Lifestyle',
    price: 799,
    color: 'green',
    symbol: '🧴',
    description: 'Reusable hydration for every day.'
  },
  {
    id: 5,
    name: 'Table Lamp',
    category: 'Home',
    price: 1299,
    color: 'peach',
    symbol: '💡',
    description: 'A warm accent for your workspace.'
  },
  {
    id: 6,
    name: 'Pen Set',
    category: 'Stationery',
    price: 249,
    color: 'lavender',
    symbol: '🖊️',
    description: 'A practical set for everyday writing.'
  }
];

const money = n => '₹' + n.toLocaleString('en-IN');

function App() {
  const [carts, setCarts] = useState({});
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const [checkout, setCheckout] = useState(false);
  const [done, setDone] = useState(false);

  const categories = ['All', 'Home', 'Lifestyle', 'Stationery'];

  const count = Object.values(carts).reduce(
    (a, b) => a + b,
    0
  );

  const total = products.reduce(
    (s, p) => s + p.price * (carts[p.id] || 0),
    0
  );

  const visible = useMemo(
    () =>
      products.filter(
        p =>
          (category === 'All' || p.category === category) &&
          (`${p.name} ${p.category}`
            .toLowerCase()
            .includes(search.toLowerCase()))
      ),
    [category, search]
  );

  const add = id =>
    setCarts(c => ({
      ...c,
      [id]: (c[id] || 0) + 1
    }));

  const change = (id, d) =>
    setCarts(c => {
      const n = {
        ...c,
        [id]: Math.max(0, (c[id] || 0) + d)
      };

      if (!n[id]) delete n[id];

      return n;
    });

  const confirm = () => {
    setCarts({});
    setCheckout(false);
    setCartOpen(false);
    setDone(true);
  };

  return (
    <div className="page">

      <div className="topline">
        A considered collection of everyday essentials
      </div>

      <header className="header">
        <a className="brand" href="#">
          northline<span>.</span>
        </a>

        <nav>
          {categories.map(c => (
            <button
              key={c}
              className={
                category === c
                  ? 'nav-item selected'
                  : 'nav-item'
              }
              onClick={() => setCategory(c)}
            >
              {c === 'All' ? 'All products' : c}
            </button>
          ))}
        </nav>

        <button
          className="cart-button"
          onClick={() => setCartOpen(true)}
        >
          <ShoppingCart size={18} />
          <span>Cart</span>
          <b>{count}</b>
        </button>
      </header>

      <main>

        <section className="intro">
          <div>
            <p className="kicker">
              THE EVERYDAY COLLECTION
            </p>

            <h1>
              Useful things.
              <br />
              <span>Simply chosen.</span>
            </h1>

            <p className="intro-description">
              Discover practical essentials for your home,
              workspace and daily routine.
            </p>

            <a className="shop-link" href="#products">
              Explore products
              <ArrowRight size={16} />
            </a>
          </div>

          <div className="intro-panel">
            <small>NORTHLINE / 001</small>

            <div className="shape shape-one"></div>
            <div className="shape shape-two"></div>

            <strong>
              Designed for
              <br />
              everyday living.
            </strong>
          </div>
        </section>

        <section className="products-section" id="products">

          <div className="section-heading">
            <div>
              <p className="kicker">OUR PRODUCTS</p>
              <h2>Shop the collection</h2>
            </div>

            <label className="search-box">
              <Search size={17} />

              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search products"
              />
            </label>
          </div>

          <div className="category-row">
            {categories.map(c => (
              <button
                key={c}
                className={
                  category === c
                    ? 'category active'
                    : 'category'
                }
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}

            <span>{visible.length} items</span>
          </div>

          {visible.length ? (
            <div className="product-grid">

              {visible.map(p => (
                <article
                  className="product-card"
                  key={p.id}
                >
                  <div className={`product-image ${p.color}`}>
                    <span>{p.symbol}</span>

                    <button
                      className="add-button"
                      onClick={() => add(p.id)}
                      aria-label={`Add ${p.name}`}
                    >
                      <Plus size={19} />
                    </button>
                  </div>

                  <div className="product-details">
                    <small>{p.category}</small>

                    <h3>{p.name}</h3>

                    <p>{p.description}</p>

                    <div className="product-bottom">
                      <strong>{money(p.price)}</strong>

                      <button onClick={() => add(p.id)}>
                        Add to cart
                      </button>
                    </div>
                  </div>
                </article>
              ))}

            </div>
          ) : (
            <div className="no-results">
              <Search />

              <h3>No matching products</h3>

              <p>Try a different search or category.</p>

              <button
                onClick={() => {
                  setSearch('');
                  setCategory('All');
                }}
              >
                Clear filters
              </button>
            </div>
          )}

        </section>

        <section className="service-strip">
          <div>
            <b>01</b>
            Curated essentials
          </div>

          <div>
            <b>02</b>
            Simple shopping
          </div>

          <div>
            <b>03</b>
            Checkout preview
          </div>
        </section>

      </main>

      <footer>
        <a className="brand" href="#">
          northline<span>.</span>
        </a>

        <p>Mini E-Commerce App · Portfolio prototype</p>

        <small>© 2026 Northline Store</small>
      </footer>

      {cartOpen && (
        <div
          className="backdrop"
          onClick={e => {
            if (e.target === e.currentTarget) {
              setCartOpen(false);
            }
          }}
        >
          <aside className="cart-panel">

            <div className="panel-header">
              <div>
                <p className="kicker">YOUR SELECTION</p>
                <h2>Shopping cart ({count})</h2>
              </div>

              <button
                className="close-button"
                onClick={() => setCartOpen(false)}
              >
                <X />
              </button>
            </div>

            {!count ? (
              <div className="empty-cart">
                <ShoppingCart size={32} />

                <h3>Your cart is empty</h3>

                <p>Add a few products to get started.</p>

                <button
                  className="primary-button"
                  onClick={() => setCartOpen(false)}
                >
                  Continue shopping
                </button>
              </div>
            ) : (
              <>
                <div className="cart-list">
                  {products
                    .filter(p => carts[p.id])
                    .map(p => (
                      <div className="cart-row" key={p.id}>

                        <div className={`cart-thumb ${p.color}`}>
                          {p.symbol}
                        </div>

                        <div className="cart-product">
                          <strong>{p.name}</strong>

                          <span>{money(p.price)}</span>

                          <div className="quantity">
                            <button
                              onClick={() => change(p.id, -1)}
                            >
                              <Minus size={13} />
                            </button>

                            <span>{carts[p.id]}</span>

                            <button
                              onClick={() => change(p.id, 1)}
                            >
                              <Plus size={13} />
                            </button>
                          </div>
                        </div>

                        <b>
                          {money(p.price * carts[p.id])}
                        </b>

                      </div>
                    ))}
                </div>

                <div className="cart-footer">
                  <div className="total-row">
                    <span>Subtotal</span>
                    <strong>{money(total)}</strong>
                  </div>

                  <p>
                    Shipping and taxes are not included
                    in this demo.
                  </p>

                  <button
                    className="primary-button wide"
                    onClick={() => {
                      setCartOpen(false);
                      setCheckout(true);
                    }}
                  >
                    Continue to checkout
                    <ArrowRight size={16} />
                  </button>
                </div>
              </>
            )}

          </aside>
        </div>
      )}

      {checkout && (
        <div
          className="modal-backdrop"
          onClick={e => {
            if (e.target === e.currentTarget) {
              setCheckout(false);
            }
          }}
        >
          <section className="checkout-modal">

            <button
              className="close-button modal-close"
              onClick={() => setCheckout(false)}
            >
              <X />
            </button>

            <p className="kicker">CHECKOUT PREVIEW</p>

            <h2>Review your order</h2>

            <p className="modal-subtitle">
              This is a demonstration only.
              No payment will be collected.
            </p>

            <div className="order-lines">
              {products
                .filter(p => carts[p.id])
                .map(p => (
                  <div key={p.id}>
                    <span>
                      {p.name} × {carts[p.id]}
                    </span>

                    <b>
                      {money(p.price * carts[p.id])}
                    </b>
                  </div>
                ))}
            </div>

            <div className="total-row order-total">
              <span>Total</span>
              <strong>{money(total)}</strong>
            </div>

            <div className="notice">
              Demo checkout · No real order or payment is created.
            </div>

            <button
              className="primary-button wide"
              onClick={confirm}
            >
              Confirm demo order
              <ArrowRight size={16} />
            </button>

          </section>
        </div>
      )}

      {done && (
        <div className="modal-backdrop">
          <section className="success-modal">

            <div className="success-icon">
              <Check />
            </div>

            <p className="kicker">DEMO COMPLETE</p>

            <h2>Order confirmed</h2>

            <p>
              Your demo order has been completed.
              No payment was taken.
            </p>

            <button
              className="primary-button wide"
              onClick={() => setDone(false)}
            >
              Continue shopping
            </button>

          </section>
        </div>
      )}

    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
