import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(name, email, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-sm mx-auto px-6 py-16">
      <h1 className="font-display font-extrabold text-3xl text-[#1B2A4A] mb-1">Create account</h1>
      <p className="text-[#334155]/60 text-sm mb-8">Join to start shopping.</p>

      {error && (
        <p className="text-[#D64545] text-sm bg-[#D64545]/10 rounded-md px-3 py-2 mb-4">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-mono uppercase tracking-wide text-[#334155]/60 mb-1">
            Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full border border-[#1B2A4A]/20 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#F5A623]"
          />
        </div>
        <div>
          <label className="block text-xs font-mono uppercase tracking-wide text-[#334155]/60 mb-1">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full border border-[#1B2A4A]/20 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#F5A623]"
          />
        </div>
        <div>
          <label className="block text-xs font-mono uppercase tracking-wide text-[#334155]/60 mb-1">
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full border border-[#1B2A4A]/20 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#F5A623]"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#1B2A4A] text-white font-semibold py-2.5 rounded-md hover:bg-[#1B2A4A]/90 disabled:opacity-50 transition-colors"
        >
          {loading ? 'Creating account...' : 'Register'}
        </button>
      </form>

      <p className="text-sm text-[#334155]/60 mt-6 text-center">
        Already have an account?{' '}
        <Link to="/login" className="text-[#1B2A4A] font-medium underline">
          Log In
        </Link>
      </p>
    </div>
  );
};

export default Register;