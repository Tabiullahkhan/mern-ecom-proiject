import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { refreshCartCount } = useCart();

  const fetchCart = async () => {
    try {
      const { data } = await axiosInstance.get('/cart');
      setCart(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load cart');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const updateQuantity = async (productId, quantity) => {
    if (quantity < 1) return;
    try {
      const { data } = await axiosInstance.put(`/cart/${productId}`, { quantity });
      setCart(data);
      refreshCartCount();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update quantity');
    }
  };

  const removeItem = async (productId) => {
    try {
      const { data } = await axiosInstance.delete(`/cart/${productId}`);
      setCart(data);
      refreshCartCount();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to remove item');
    }
  };

  if (loading) return <p className="text-center py-20 text-[#334155]">Loading cart...</p>;
  if (error) return <p className="text-center py-20 text-[#D64545]">{error}</p>;

  const items = cart?.items || [];
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = total > 100 ? 0 : total > 0 ? 10 : 0;
  const grandTotal = total + shipping;

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="font-display font-extrabold text-3xl text-[#1B2A4A] mb-8">Your Cart</h1>

      {items.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-[#334155]/60 mb-4">Your cart is empty.</p>
          <Link
            to="/"
            className="inline-block bg-[#1B2A4A] text-white font-semibold px-6 py-2 rounded-md hover:bg-[#1B2A4A]/90 transition-colors"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={item.product}
                className="flex items-center gap-4 bg-white border border-[#1B2A4A]/10 rounded-xl p-4"
              >
                <img
                  src={item.image || 'https://placehold.co/80'}
                  alt={item.name}
                  className="w-16 h-16 object-cover rounded-md"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-display font-semibold text-[#1B2A4A] text-sm truncate">
                    {item.name}
                  </p>
                  <span
                    className="inline-block font-mono text-xs text-[#1B2A4A] bg-[#F5A623]/15 pl-2 pr-1.5 py-0.5 rounded-r-md mt-1"
                    style={{ borderLeft: '2px dashed #F5A623' }}
                  >
                    ${item.price}
                  </span>
                </div>
                <input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) => updateQuantity(item.product, Number(e.target.value))}
                  className="w-14 border border-[#1B2A4A]/20 rounded-md px-2 py-1.5 text-center text-sm focus:outline-none focus:ring-2 focus:ring-[#F5A623]"
                />
                <p className="w-20 text-right font-mono text-sm font-semibold text-[#1B2A4A]">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
                <button
                  onClick={() => removeItem(item.product)}
                  className="text-[#D64545] text-sm hover:underline"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="bg-white border border-[#1B2A4A]/10 rounded-xl p-6 h-fit">
            <h2 className="font-display font-bold text-[#1B2A4A] mb-4">Order Summary</h2>
            <div className="space-y-2 text-sm text-[#334155]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-mono">${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-mono">{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
              </div>
            </div>
            <hr className="my-4 border-[#1B2A4A]/10" />
            <div className="flex justify-between font-display font-bold text-[#1B2A4A] mb-6">
              <span>Total</span>
              <span className="font-mono">${grandTotal.toFixed(2)}</span>
            </div>
            <button
              onClick={() => navigate('/checkout')}
              className="w-full bg-[#1B2A4A] text-white font-semibold py-3 rounded-md hover:bg-[#1B2A4A]/90 transition-colors"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;