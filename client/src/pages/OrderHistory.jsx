import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';

const statusStyles = {
  pending: 'bg-[#334155]/10 text-[#334155]',
  paid: 'bg-[#1B2A4A]/10 text-[#1B2A4A]',
  shipped: 'bg-[#F5A623]/15 text-[#F5A623]',
  delivered: 'bg-[#1F9D55]/15 text-[#1F9D55]',
  cancelled: 'bg-[#D64545]/15 text-[#D64545]',
};

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await axiosInstance.get('/orders/myorders');
        setOrders(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load orders');
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return <p className="text-center py-20 text-[#334155]">Loading your orders...</p>;
  if (error) return <p className="text-center py-20 text-[#D64545]">{error}</p>;

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="font-display font-extrabold text-3xl text-[#1B2A4A] mb-8">Your Orders</h1>

      {orders.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-[#334155]/60 mb-4">You haven't placed any orders yet.</p>
          <Link
            to="/"
            className="inline-block bg-[#1B2A4A] text-white font-semibold px-6 py-2 rounded-md hover:bg-[#1B2A4A]/90 transition-colors"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-5">
          {orders.map((order) => (
            <div key={order._id} className="bg-white border border-[#1B2A4A]/10 rounded-xl p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="font-mono text-xs text-[#334155]/50">
                  #{order._id.slice(-8).toUpperCase()}
                </span>
                <span
                  className={`text-xs font-semibold uppercase tracking-wide px-3 py-1 rounded-full ${statusStyles[order.status] || 'bg-[#334155]/10 text-[#334155]'}`}
                >
                  {order.status}
                </span>
              </div>

              <p className="text-xs text-[#334155]/50 mb-4">
                Placed on {new Date(order.createdAt).toLocaleDateString()}
              </p>

              <div className="space-y-2 mb-4">
                {order.items.map((item) => (
                  <div key={item.product} className="flex items-center gap-3">
                    <img
                      src={item.image || 'https://placehold.co/40'}
                      alt={item.name}
                      className="w-9 h-9 object-cover rounded-md"
                    />
                    <span className="text-sm text-[#334155] flex-1">
                      {item.name} × {item.quantity}
                    </span>
                    <span className="font-mono text-sm text-[#1B2A4A]">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex justify-end pt-3 border-t border-[#1B2A4A]/10">
                <span className="font-display font-bold text-[#1B2A4A]">
                  Total: <span className="font-mono">${order.totalPrice.toFixed(2)}</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderHistory;