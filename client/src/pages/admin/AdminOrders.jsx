import { useState, useEffect } from 'react';
import axiosInstance from '../../api/axiosInstance';

const statusOptions = ['pending', 'paid', 'shipped', 'delivered', 'cancelled'];

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchOrders = async () => {
    try {
      const { data } = await axiosInstance.get('/orders');
      setOrders(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await axiosInstance.put(`/orders/${orderId}/status`, { status: newStatus });
      fetchOrders();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update status');
    }
  };

  if (loading) return <p className="text-[#334155]">Loading orders...</p>;
  if (error) return <p className="text-[#D64545]">{error}</p>;

  return (
    <div>
      <h2 className="font-display font-bold text-2xl text-[#1B2A4A] mb-6">Manage Orders</h2>

      {orders.length === 0 ? (
        <p className="text-[#334155]/60">No orders yet.</p>
      ) : (
        <div className="bg-white border border-[#1B2A4A]/10 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#1B2A4A]/10 bg-[#1B2A4A]/5 text-left">
                <th className="p-3 font-mono text-xs uppercase text-[#334155]/60">Order ID</th>
                <th className="p-3 font-mono text-xs uppercase text-[#334155]/60">Customer</th>
                <th className="p-3 font-mono text-xs uppercase text-[#334155]/60 text-center">Total</th>
                <th className="p-3 font-mono text-xs uppercase text-[#334155]/60 text-center">Status</th>
                <th className="p-3 font-mono text-xs uppercase text-[#334155]/60 text-center">Placed On</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id} className="border-b border-[#1B2A4A]/5 last:border-0">
                  <td className="p-3 font-mono text-xs text-[#334155]/60">
                    #{order._id.slice(-8).toUpperCase()}
                  </td>
                  <td className="p-3 text-[#1B2A4A]">{order.user?.name || 'Unknown'}</td>
                  <td className="p-3 text-center font-mono">${order.totalPrice.toFixed(2)}</td>
                  <td className="p-3 text-center">
                    <select
                      value={order.status}
                      onChange={(e) => handleStatusChange(order._id, e.target.value)}
                      className="border border-[#1B2A4A]/20 rounded-md px-2 py-1 text-xs focus:outline-none focus:ring-2 focus:ring-[#F5A623]"
                    >
                      {statusOptions.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                  <td className="p-3 text-center text-[#334155]/60">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminOrders;