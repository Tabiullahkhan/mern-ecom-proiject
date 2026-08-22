import { useState } from 'react';
import axiosInstance from '../api/axiosInstance';

const Checkout = () => {
  const [fullName, setFullName] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { data: order } = await axiosInstance.post('/orders', {
        shippingAddress: { fullName, address, city, postalCode, country, phone },
        paymentMethod: 'Stripe',
      });

      const { data: session } = await axiosInstance.post(
        `/orders/${order._id}/create-checkout-session`
      );

      window.location.href = session.url;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to start checkout');
      setLoading(false);
    }
  };

  const inputClass =
    'w-full border border-[#1B2A4A]/20 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#F5A623]';
  const labelClass = 'block text-xs font-mono uppercase tracking-wide text-[#334155]/60 mb-1';

  return (
    <div className="max-w-md mx-auto px-6 py-12">
      <h1 className="font-display font-extrabold text-3xl text-[#1B2A4A] mb-2">Checkout</h1>
      <p className="text-[#334155]/60 text-sm mb-8">
        You'll be redirected to Stripe to complete payment securely.
      </p>

      {error && (
        <p className="text-[#D64545] text-sm bg-[#D64545]/10 rounded-md px-3 py-2 mb-4">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className={labelClass}>Full Name</label>
          <input className={inputClass} value={fullName} onChange={(e) => setFullName(e.target.value)} required />
        </div>
        <div>
          <label className={labelClass}>Address</label>
          <input className={inputClass} value={address} onChange={(e) => setAddress(e.target.value)} required />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>City</label>
            <input className={inputClass} value={city} onChange={(e) => setCity(e.target.value)} required />
          </div>
          <div>
            <label className={labelClass}>Postal Code</label>
            <input className={inputClass} value={postalCode} onChange={(e) => setPostalCode(e.target.value)} required />
          </div>
        </div>
        <div>
          <label className={labelClass}>Country</label>
          <input className={inputClass} value={country} onChange={(e) => setCountry(e.target.value)} required />
        </div>
        <div>
          <label className={labelClass}>Phone</label>
          <input className={inputClass} value={phone} onChange={(e) => setPhone(e.target.value)} required />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#1B2A4A] text-white font-semibold py-3 rounded-md hover:bg-[#1B2A4A]/90 disabled:opacity-50 transition-colors mt-2"
        >
          {loading ? 'Redirecting to payment...' : 'Proceed to Payment'}
        </button>
      </form>
    </div>
  );
};

export default Checkout;