import { useState, useEffect } from 'react';
import axiosInstance from '../api/axiosInstance';
import { Link } from 'react-router-dom';

const trustBadges = [
  { icon: '🔒', title: 'Secure Checkout', desc: 'Payments processed by Stripe' },
  { icon: '🚚', title: 'Fast Shipping', desc: 'Free over $100' },
  { icon: '↩️', title: 'Easy Returns', desc: '30-day return window' },
  { icon: '✓', title: 'Verified Reviews', desc: 'Only from real buyers' },
];

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axiosInstance.get('/products');
        setProducts(data.products);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load products');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const categories = ['All', ...new Set(products.map((p) => p.category))];

  const filteredProducts =
    activeCategory === 'All'
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <div>
      {/* Hero */}
      <div className="bg-[#1B2A4A] text-white">
        <div className="max-w-6xl mx-auto px-6 py-16 flex flex-col items-start">
          <span className="font-mono text-xs tracking-widest text-[#F5A623] uppercase mb-3">
            New arrivals every week
          </span>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl leading-tight max-w-xl">
            Everything you need,
            <br />
            priced to make sense.
          </h1>
          <p className="text-white/60 mt-4 max-w-md">
            Electronics, footwear, home goods, and more — sourced, checked, and shipped
            with a straightforward price tag on every item.
          </p>
        </div>
      </div>

      {/* Trust badges */}
      <div className="bg-white border-b border-[#1B2A4A]/10">
        <div className="max-w-6xl mx-auto px-6 py-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {trustBadges.map((badge) => (
            <div key={badge.title} className="flex items-center gap-3">
              <span className="text-2xl">{badge.icon}</span>
              <div>
                <p className="font-display font-semibold text-sm text-[#1B2A4A]">
                  {badge.title}
                </p>
                <p className="text-xs text-[#334155]/50">{badge.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display font-bold text-2xl text-[#1B2A4A]">
            Browse Products
          </h2>
          {!loading && (
            <span className="font-mono text-xs text-[#334155]/50">
              {filteredProducts.length} item{filteredProducts.length !== 1 ? 's' : ''}
            </span>
          )}
        </div>

        {/* Category pills */}
        {!loading && categories.length > 1 && (
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                  activeCategory === cat
                    ? 'bg-[#1B2A4A] text-white border-[#1B2A4A]'
                    : 'bg-white text-[#334155] border-[#1B2A4A]/15 hover:border-[#1B2A4A]/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {loading && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-square bg-[#1B2A4A]/5 rounded-xl mb-3" />
                <div className="h-3 bg-[#1B2A4A]/5 rounded w-3/4 mb-2" />
                <div className="h-3 bg-[#1B2A4A]/5 rounded w-1/2" />
              </div>
            ))}
          </div>
        )}

        {error && <p className="text-center py-20 text-[#D64545]">{error}</p>}

        {!loading && !error && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.length === 0 && (
              <p className="col-span-full text-center text-[#334155]/50 py-16">
                No products found.
              </p>
            )}

            {filteredProducts.map((product) => (
              <Link
                key={product._id}
                to={`/products/${product._id}`}
                className="group bg-white rounded-xl border border-[#1B2A4A]/10 overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all"
              >
                <div className="aspect-square overflow-hidden bg-[#F7F7F5] relative">
                  <img
                    src={product.images?.[0]?.url || 'https://placehold.co/300'}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {product.stock === 0 && (
                    <span className="absolute top-2 left-2 bg-[#D64545] text-white text-[10px] font-mono font-bold uppercase px-2 py-1 rounded">
                      Sold out
                    </span>
                  )}
                </div>

                <div className="p-4">
                  <h3 className="font-display font-semibold text-[#1B2A4A] text-sm leading-snug mb-2 line-clamp-2">
                    {product.name}
                  </h3>

                  <div className="flex items-center justify-between">
                    <span
                      className="font-mono text-sm font-semibold text-[#1B2A4A] bg-[#F5A623]/15 pl-2.5 pr-2 py-1 rounded-r-md"
                      style={{ borderLeft: '2px dashed #F5A623' }}
                    >
                      ${product.price}
                    </span>
                    <span className="text-xs text-[#334155]/50">{product.category}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;